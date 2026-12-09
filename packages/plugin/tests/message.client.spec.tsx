// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { writeClipboard } from '@deepseek-ai/dsh-client-ui-primitives'
import { useMarkdown } from '../src/client/Message.tsx'
vi.mock('@deepseek-ai/dsh-client-ui-primitives', async () => (await import('./primitives-mock.tsx')).primitives())
afterEach(() => { cleanup(); vi.mocked(writeClipboard).mockClear() })
const t = ((key: string) => key) as never

function Reply({ text }: { text: string }) { return <>{useMarkdown(t)(text)}</> }

describe('inline code in a reply', () => {
  it('offers a copy control for the piece under the pointer, and copies exactly its text', async () => {
    render(<Reply text={'Run `pnpm test` then `pnpm run build`.'} />)
    expect(screen.queryByRole('button', { name: 'copy' })).toBeNull()
    fireEvent.pointerOver(screen.getByText('pnpm run build'))
    fireEvent.click(screen.getByRole('button', { name: 'copy' }))
    expect(writeClipboard).toHaveBeenCalledExactlyOnceWith('pnpm run build')
    expect(await screen.findByRole('button', { name: 'copied' })).toBeTruthy()
  })
  it('does not report a copy the clipboard refused', async () => {
    vi.mocked(writeClipboard).mockResolvedValueOnce(false)
    render(<Reply text={'Use `x`.'} />)
    fireEvent.pointerOver(screen.getByText('x'))
    fireEvent.click(screen.getByRole('button', { name: 'copy' }))
    await vi.waitFor(() => expect(writeClipboard).toHaveBeenCalledOnce())
    expect(screen.queryByRole('button', { name: 'copied' })).toBeNull()
  })
  it('waits while the pointer crosses to the control, goes once it moves on, and stays after a touch', () => {
    vi.useFakeTimers()
    try {
      render(<Reply text={'Use `x`.'} />)
      const code = screen.getByText('x')
      const control = () => screen.queryByRole('button', { name: 'copy' })
      fireEvent.pointerOver(code)
      fireEvent.pointerOut(code, { relatedTarget: document.body })
      fireEvent.pointerEnter(control()!.parentElement!)
      act(() => { vi.advanceTimersByTime(1000) })
      expect(control()).toBeTruthy()
      fireEvent.pointerLeave(control()!.parentElement!)
      act(() => { vi.advanceTimersByTime(1000) })
      expect(control()).toBeNull()
      fireEvent.pointerOver(code, { pointerType: 'touch' })
      fireEvent.pointerOut(code, { pointerType: 'touch', relatedTarget: document.body })
      act(() => { vi.advanceTimersByTime(1000) })
      expect(control()).toBeTruthy()
    } finally { vi.useRealTimers() }
  })
  it('names the piece an anchor while its control shows, gives the control that name, and takes the name back', () => {
    vi.useFakeTimers()
    try {
      render(<Reply text={'Run `pnpm test` then `pnpm run build`.'} />)
      const [first, second] = [screen.getByText('pnpm test'), screen.getByText('pnpm run build')]
      const named = (code: HTMLElement) => code.style.getPropertyValue('anchor-name')
      const control = () => screen.queryByRole('button', { name: 'copy' })?.parentElement
      expect(named(first)).toBe('')
      fireEvent.pointerOver(first)
      expect(named(first)).toMatch(/^--personal-chat-[\w-]+$/u)
      expect(control()!.style.getPropertyValue('--anchor')).toBe(named(first))
      // The control is drawn outside the reply, so the shared name is all that ties it to the code.
      expect(control()!.parentElement).toBe(document.body)
      fireEvent.pointerOver(second)
      expect(named(first)).toBe('')
      expect(named(second)).toMatch(/^--personal-chat-[\w-]+$/u)
      expect(control()!.style.getPropertyValue('--anchor')).toBe(named(second))
      fireEvent.pointerOut(second, { relatedTarget: document.body })
      act(() => { vi.advanceTimersByTime(1000) })
      expect(control()).toBeUndefined()
      expect(named(second)).toBe('')
    } finally { vi.useRealTimers() }
  })
  it('drops the control when the reply\'s text changes, so it never copies what the reply no longer shows', async () => {
    const { rerender } = render(<Reply text={'Use `old-command`.'} />)
    fireEvent.pointerOver(screen.getByText('old-command'), { pointerType: 'touch' })
    expect(screen.getByRole('button', { name: 'copy' })).toBeTruthy()
    rerender(<Reply text={'Use `new-command`.'} />)
    expect(screen.queryByRole('button', { name: 'copy' })).toBeNull()
    fireEvent.pointerOver(screen.getByText('new-command'))
    fireEvent.click(screen.getByRole('button', { name: 'copy' }))
    expect(writeClipboard).toHaveBeenCalledExactlyOnceWith('new-command')
  })
  it('does not bring the control back when the text returns to what it was opened over', () => {
    const { rerender } = render(<Reply text={'Use `command-A`.'} />)
    fireEvent.pointerOver(screen.getByText('command-A'), { pointerType: 'touch' })
    rerender(<Reply text={'Use `command-B`.'} />)
    rerender(<Reply text={'Plain text.'} />)
    rerender(<Reply text={'Use `command-A`.'} />)
    expect(screen.queryByRole('button', { name: 'copy' })).toBeNull()
    fireEvent.pointerOver(screen.getByText('command-A'))
    fireEvent.click(screen.getByRole('button', { name: 'copy' }))
    expect(writeClipboard).toHaveBeenCalledExactlyOnceWith('command-A')
  })
  it('leaves a code block to its own copy control', () => {
    render(<Reply text={'```sh\nls -la\n```'} />)
    fireEvent.pointerOver(screen.getByText('ls -la'))
    expect(screen.queryByRole('button', { name: 'copy' })).toBeNull()
  })
})
