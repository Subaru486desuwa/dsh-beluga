// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { useRef, useSyncExternalStore } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import { ChatMessages } from '../src/client/Chat.tsx'
import { ChatNavigation } from '../src/client/Navigation.tsx'
import { PersonalPage } from '../src/client/Page.tsx'
import type { NavigationProps, PersonalCommands } from '../src/client/contract.ts'
import type { PersonalState } from '../src/client/model.ts'
import type { ChatMessageView, ConversationDetail, ConversationId, ConversationSummary, LiveTurn } from '../src/shared/types.ts'

/** What the stand-in primitives drew, in order: reply Markdown and sidebar row titles. */
const drawn = vi.hoisted(() => ({ markdown: [] as string[], titles: [] as unknown[] }))
vi.mock('@deepseek-ai/dsh-client-ui-primitives', async () => {
  const base = (await import('./primitives-mock.tsx')).primitives()
  const counted: Record<string, unknown> = {
    MarkdownText: ({ text }: { text: string }) => { drawn.markdown.push(text); return <p>{text}</p> },
    TextShimmer: ({ children }: { children: unknown }) => { drawn.titles.push(children); return <span>{children as never}</span> },
  }
  return new Proxy(base, { get: (target, key) => typeof key === 'string' && key in counted ? counted[key] : target[key as string], has: (target, key) => key in target })
})
afterEach(() => { cleanup(); drawn.markdown.length = 0; drawn.titles.length = 0 })
const t = ((key: string) => key) as never
const commands = {} as PersonalCommands
const message = (id: string, role: ChatMessageView['role'], text: string): ChatMessageView => ({ id, role, text, time: 1, attachmentIds: [], toolNames: [] })
const live = (text: string): LiveTurn => ({ id: 'turn', branchId: 'b' as never, text, reasoning: '', stepElapsedMs: 0 })
const detail = { conversation: { id: 'chat', branches: [], archiveRevisions: [] }, attachments: [], messages: [message('u1', 'user', 'First?'), message('a1', 'assistant', 'First answer.'), message('u2', 'user', 'Second?')] } as unknown as ConversationDetail
/** The state after a delta, as the model makes it: only `detail.live` is new. */
const streaming = (base: PersonalState, text: string): PersonalState => ({ ...base, detail: { ...base.detail!, live: live(text) } })

it('draws only the running reply again for a streamed delta', () => {
  const state = { busy: false, detail } as unknown as PersonalState
  const view = render(<ChatMessages state={streaming(state, 'Sec')} commands={commands} t={t} />)
  view.rerender(<ChatMessages state={streaming(state, 'Second answer.')} commands={commands} t={t} />)
  expect(screen.getByText('Second answer.')).toBeTruthy()
  expect(drawn.markdown).toEqual(['First answer.', 'Sec', 'Second answer.'])
})

it('keeps the chat list as drawn while a reply streams into the open chat, and draws it again when the list changes', () => {
  const chat = (title: string): ConversationSummary => ({ id: title as ConversationId, title, updatedAt: Date.now(), pinned: false, archived: false, activity: 'idle' })
  const store = createSnapshotStore({ busy: false, status: 'ready', query: '', results: [chat('One'), chat('Two')], detail } as unknown as PersonalState)
  // The Harness selector hook: a selection equal to the last one keeps its identity, so the component is not drawn again.
  const usePersonal = <S,>(select: (state: PersonalState) => S, equal: (a: S, b: S) => boolean = Object.is): S => {
    const last = useRef<{ readonly value: S } | undefined>(undefined)
    return useSyncExternalStore(store.subscribe, () => {
      const next = select(store.getSnapshot())
      if (last.current && equal(last.current.value, next)) return last.current.value
      last.current = { value: next }
      return next
    })
  }
  const props = { wide: true, expandSidebar: vi.fn(), usePersonal, commands, useStore: (select: (value: { order: 'time' }) => unknown) => select({ order: 'time' }), useSeated: (select: (value: boolean) => unknown) => select(false), setOrder: vi.fn(), t } as unknown as NavigationProps
  render(<ChatNavigation {...props} />)
  expect(drawn.titles).toEqual(['One', 'Two'])
  act(() => { store.set(streaming(store.getSnapshot(), 'Sec')) })
  act(() => { store.set(streaming(store.getSnapshot(), 'Second answer.')) })
  expect(drawn.titles).toEqual(['One', 'Two'])
  act(() => { store.set({ ...store.getSnapshot(), results: [chat('Three')] }) })
  expect(drawn.titles).toEqual(['One', 'Two', 'Three'])
  // Of memory the list shows only how many candidates wait.
  const memory = (...states: string[]) => ({ ...store.getSnapshot(), memory: { candidates: states.map(state => ({ state })) } }) as unknown as PersonalState
  act(() => { store.set(memory('saved')) })
  act(() => { store.set(memory('saved', 'dismissed')) })
  expect(drawn.titles).toEqual(['One', 'Two', 'Three'])
  act(() => { store.set(memory('saved', 'pending')) })
  expect(drawn.titles).toEqual(['One', 'Two', 'Three', 'Three'])
  expect(screen.getByLabelText('candidatesCount').textContent).toBe('1')
})

it('lays out the original of an imported chat only while its fold is open, and once while a reply streams below it', () => {
  const route = { provider: 'fixture', model: 'echo', name: 'Fixture', images: false }
  const original = { title: 'Imported', mapping: { answer: { message: 'Earlier answer' } } }
  const archive = { revisionId: 'revision', selectedNode: 'answer', nodes: [], branchNodes: [{ id: 'answer', parent: null, children: [], role: 'assistant', time: 1, text: 'Earlier answer', structural: false, reasoning: false, unsupportedContent: false }], original, warnings: [] }
  const conversation = { id: 'chat', title: 'Title', branches: [{ id: 'b', messageIds: ['new'] }], selectedBranchId: 'b', archiveRevisions: ['revision'], archived: false }
  const state = { status: 'ready', results: [], query: '', settings: undefined, busy: false, imports: [], models: [route], selectedModel: route, web: false, detail: { conversation, archive, messages: [message('new', 'user', 'Carrying on')], attachments: [] } } as unknown as PersonalState
  const page = (value: PersonalState) => <PersonalPage {...{ usePersonal: ((select: (current: unknown) => unknown) => select(value)) as never, useStore: (() => null) as never, commands, t } as never} />
  const serialized = vi.spyOn(JSON, 'stringify')
  const times = () => serialized.mock.calls.filter(call => call[0] === original).length
  try {
    const view = render(page(streaming(state, 'Sec')))
    const fold = screen.getByText('original').closest('details')!
    const toggle = (open: boolean) => { fold.open = open; fireEvent(fold, new Event('toggle')) }
    expect(times()).toBe(0)
    expect(fold.querySelector('pre')).toBeNull()
    toggle(true)
    expect(fold.querySelector('pre')?.textContent).toContain('"title": "Imported"')
    view.rerender(page(streaming(state, 'Second answer.')))
    expect(screen.getByText('Second answer.')).toBeTruthy()
    expect(screen.getByText('Earlier answer')).toBeTruthy()
    expect(times()).toBe(1)
    toggle(false)
    expect(fold.querySelector('pre')).toBeNull()
  } finally { serialized.mockRestore() }
})
