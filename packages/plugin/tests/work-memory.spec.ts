import { describe, expect, it, vi } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { brandString } from '@deepseek-ai/dsh-brand'
import type { ToolDefinition, ToolExecution } from '@deepseek-ai/dsh-tools'
import { isDelegated, lookupRefusal, MEMORY_LOOKUP, memoryLookup, memoryLookupTool, offerMemoryLookup, type AgentOwnership } from '../src/host/work-memory.ts'
import type { Memory, MemoryId } from '../src/shared/types.ts'

const memory = (text: string, index: number): Memory => ({ id: brandString<MemoryId>('m' + index), revision: 1, text, category: 'preference', scope: 'personal', source: { kind: 'manual' }, createdAt: index, updatedAt: index, state: 'active' })
type FakeAgent = ReturnType<typeof agent>
const agent = (header: { origin?: string; delegationDepth?: number } = {}) => ({ session: { header } })
const execution = (fields: Partial<Record<'name' | 'agent' | 'parent', unknown>>) => ({ name: MEMORY_LOOKUP, ...fields }) as unknown as ToolExecution
/** The live agents as one Harness release tells them: `roots` is the registry of 0.2.1-rc.3, `rootOf` the subagent service from 0.2.2-rc.5. */
const ownership = ({ live, roots, rootOf }: { live: FakeAgent[]; roots?: FakeAgent[]; rootOf?: (agent: FakeAgent) => FakeAgent }) =>
  ({ agents: { list: () => live, ...roots && { roots: () => roots } }, ...rootOf && { subagents: { rootOf } } }) as unknown as AgentOwnership

describe('Memory Lookup for Work', () => {
  it('gives the newest memories that fit beside the summary, and says how many it left out', () => {
    const memories = Array.from({ length: 40 }, (_, index) => memory('Preference number ' + index + ' '.padEnd(40, 'x'), index))
    const result = memoryLookup(memories, 'S'.repeat(5000), 2048)
    expect(Buffer.byteLength(JSON.stringify(result))).toBeLessThanOrEqual(2048)
    expect(result.summary).toHaveLength(1024)
    expect(result.memories[0]!.text).toContain('number 39')
    expect(result.omitted).toBe(40 - result.memories.length)
    expect(memoryLookup([memory('Short', 1)], '', 2048)).toEqual({ memories: [{ text: 'Short', category: 'preference' }], summary: '' })
    expect(memoryLookup([], '记'.repeat(1000), 1024).summary).toHaveLength(170)
  })
  it('answers only the main agent of a Work session calling it directly', () => {
    const root = agent()
    const harness = ownership({ live: [root] })
    expect(lookupRefusal(execution({ agent: root }), harness)).toBeUndefined()
    expect(lookupRefusal(execution({ agent: agent({ delegationDepth: 0 }) }), ownership({ live: [], roots: [] }))).toMatch(/main agent/u)
    expect(lookupRefusal(execution({ name: 'bash', agent: agent() }), harness)).toBeUndefined()
    expect(lookupRefusal(execution({ agent: root, parent: {} }), harness)).toMatch(/not from code/u)
    expect(lookupRefusal(execution({}), harness)).toMatch(/main agent/u)
    expect(lookupRefusal(execution({ agent: agent() }), harness)).toMatch(/main agent/u)
  })
  it('refuses a session whose header says delegated, whatever the running Harness says of its agent', () => {
    for (const header of [{ origin: 'subagent' }, { origin: 'a-later-kind' }, { delegationDepth: 1 }, { origin: 'subagent', delegationDepth: 2 }]) {
      const delegated = agent(header)
      expect(isDelegated(header as never)).toBe(true)
      expect(lookupRefusal(execution({ agent: delegated }), ownership({ live: [delegated] }))).toMatch(/main agent/u)
      expect(lookupRefusal(execution({ agent: delegated }), ownership({ live: [delegated], roots: [delegated] }))).toMatch(/main agent/u)
      expect(lookupRefusal(execution({ agent: delegated }), ownership({ live: [delegated], rootOf: () => delegated }))).toMatch(/main agent/u)
    }
    expect(isDelegated({})).toBe(false)
    expect(isDelegated({ delegationDepth: 0 })).toBe(false)
  })
  it('asks the registry of Harness 0.2.1-rc.3 which agents no other agent owns', () => {
    const [root, owned] = [agent(), agent({ delegationDepth: 0 })]
    const harness = ownership({ live: [root, owned], roots: [root] })
    expect(lookupRefusal(execution({ agent: root }), harness)).toBeUndefined()
    expect(lookupRefusal(execution({ agent: owned }), harness)).toMatch(/main agent/u)
  })
  it('asks the subagent service from Harness 0.2.2-rc.5 for the root of the agent\'s tree', () => {
    const [root, member, orphan, stale] = [agent(), agent(), agent(), agent()]
    const rootOf = vi.fn((asked: FakeAgent) => {
      if (asked === orphan) throw new Error('agent has no active runtime owner')
      return root
    })
    const harness = ownership({ live: [root, member, orphan], rootOf })
    expect(lookupRefusal(execution({ agent: root }), harness)).toBeUndefined()
    expect(lookupRefusal(execution({ agent: member }), harness)).toMatch(/main agent/u)
    expect(lookupRefusal(execution({ agent: orphan }), harness)).toMatch(/main agent/u)
    expect(lookupRefusal(execution({ agent: stale }), harness)).toMatch(/main agent/u)
    expect(rootOf.mock.calls.map(([asked]) => asked)).toEqual([root, member, orphan])
  })
  it('reads memories and the summary at each call, never anything else', async () => {
    const saved = vi.fn((query: string) => query ? [memory('Prefers tabs', 1)] : [memory('Prefers tabs', 1), memory('Lives in Shanghai', 2)])
    const tool = memoryLookupTool({ saved, summary: () => 'You write TypeScript.' }, 24000)
    expect(tool.name).toBe(MEMORY_LOOKUP)
    expect(await tool.execute({}, {} as never)).toEqual({ memories: [{ text: 'Lives in Shanghai', category: 'preference' }, { text: 'Prefers tabs', category: 'preference' }], summary: 'You write TypeScript.' })
    expect(await tool.execute({ query: 'tabs' }, {} as never)).toEqual({ memories: [{ text: 'Prefers tabs', category: 'preference' }], summary: 'You write TypeScript.' })
    expect(saved.mock.calls).toEqual([[''], ['tabs']])
    await expect(tool.execute({ query: 'x', path: '/etc' }, {} as never)).rejects.toThrow()
    expect(tool.output.render({}, { memories: [], summary: '' })).toEqual([{ type: 'text', text: '{"memories":[],"summary":""}' }])
  })
  it('is registered exactly while the setting is on, and removed with its scope', async () => {
    const registered = new Map<string, ToolDefinition>()
    const guards = new Set<unknown>()
    const tools = { register: vi.fn((definition: ToolDefinition) => { registered.set(definition.name, definition); return () => { registered.delete(definition.name) } }), guard: vi.fn((guard: unknown) => { guards.add(guard); return () => { guards.delete(guard) } }) }
    const [root, other] = [agent(), agent()]
    const ctx = new Context()
    ctx.provide('tools', tools as never)
    ctx.provide('agents', { list: () => [root, other] } as never)
    let on = false
    const listeners = new Set<() => void>()
    const fiber = ctx.inject(['tools', 'agents'], scope => { offerMemoryLookup(scope, { saved: () => [], summary: () => '' }, 24000, () => on, listener => { listeners.add(listener); return () => { listeners.delete(listener) } }) })
    await fiber
    expect(registered.size).toBe(0)
    on = true
    for (const listener of listeners) listener()
    expect([...registered.keys()]).toEqual([MEMORY_LOOKUP])
    expect(guards.size).toBe(1)
    // The guard reads the subagent service at each call: none at first, then one that owns `other`.
    const [guard] = [...guards] as [(call: ToolExecution) => string | undefined]
    expect(guard(execution({ agent: other }))).toBeUndefined()
    ctx.provide('subagents', { rootOf: () => root } as never)
    expect(guard(execution({ agent: other }))).toMatch(/main agent/u)
    expect(guard(execution({ agent: root }))).toBeUndefined()
    for (const listener of listeners) listener()
    expect(tools.register).toHaveBeenCalledOnce()
    on = false
    for (const listener of listeners) listener()
    await vi.waitFor(() => { expect(registered.size).toBe(0) })
    expect(guards.size).toBe(0)
    on = true
    for (const listener of listeners) listener()
    expect(registered.size).toBe(1)
    await fiber.dispose()
    expect(registered.size).toBe(0)
    expect(guards.size).toBe(0)
    expect(listeners.size).toBe(0)
  })
})
