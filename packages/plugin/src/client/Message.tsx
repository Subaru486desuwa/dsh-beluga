/** Pieces a new turn and an imported message draw the same way. */
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { IconCheckOutlineRegular, IconCopyOutlineRegular, MarkdownText, MenuSurface, Tooltip, useDismissOnOutsidePointer, writeClipboard, type MarkdownLabels } from '@deepseek-ai/dsh-client-ui-primitives'
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots'
import { useAnchorStyle } from './anchor.ts'
import { withoutRemoteImages } from './markdown.ts'
import css from './PersonalChat.module.css'

type T = TranslateNS<'personalChat'>

/**
 * Fit a text box to its text, up to a number of lines, then let it scroll.
 * @returns whether the text needs more than one line.
 */
export function autoGrow(element: HTMLTextAreaElement, maxLines: number): boolean {
  const lineHeight = parseFloat(getComputedStyle(element).lineHeight) || 24
  element.style.height = 'auto'
  const height = element.scrollHeight
  element.style.height = Math.min(height, lineHeight * maxLines) + 'px'
  return element.value.includes('\n') || height > lineHeight * 1.5
}

/** A 32px icon control with its name in a tooltip, as message actions are drawn. */
export function ActionButton({ label, onClick, disabled, pressed, children }: { label: string; onClick: () => void; disabled?: boolean; pressed?: boolean; children: ReactNode }) {
  return <Tooltip label={label} side="bottom" portal>
    <button type="button" className={css.iconAction} aria-label={label} disabled={disabled} {...pressed === undefined ? {} : { 'aria-pressed': pressed }} onClick={onClick}>{children}</button>
  </Tooltip>
}

/** Copies `text`, and confirms only a copy the clipboard accepted. */
export function CopyButton({ text, t }: { text: string; t: T }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  return <ActionButton label={t(copied ? 'copied' : 'copy')} onClick={() => {
    void writeClipboard(text).then(accepted => { if (!accepted) return; setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 1500) })
  }}>{copied ? <IconCheckOutlineRegular size={18} /> : <IconCopyOutlineRegular size={18} />}</ActionButton>
}

/** The person's words, kept exactly as written. A bubble taller than one line gets the roomier padding. */
export function UserBubble({ text, time }: { text: string; time?: number }) {
  const bubble = useRef<HTMLDivElement>(null)
  const [multiline, setMultiline] = useState(false)
  useLayoutEffect(() => {
    const element = bubble.current
    if (!element) return
    const lineHeight = parseFloat(getComputedStyle(element).lineHeight) || 24
    const measure = () => { setMultiline(text.includes('\n') || element.scrollHeight - parseFloat(getComputedStyle(element).paddingTop) * 2 > lineHeight * 1.5) }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [text])
  const content = <div ref={bubble} className={css.userBubble} data-multiline={multiline || undefined}>{text}</div>
  return time === undefined ? content : <Tooltip label={() => new Date(time).toLocaleString()} side="bottom" delayMs={600} portal>{content}</Tooltip>
}

/** How long the inline-code copy control waits for the pointer to cross to it before it goes. */
const INLINE_COPY_GRACE_MS = 200
/** @returns the inline code `target` sits in; code in a block, a link or a control keeps its own behavior. */
function inlineCode(target: EventTarget | null): HTMLElement | undefined {
  const code = target instanceof Element ? target.closest('code') : null
  return code && !code.closest('pre, a, button') && !code.querySelector('a, button') ? code : undefined
}

/** A copy control above the end of one piece of inline code; a press outside both closes it. */
function InlineCodeCopy({ code, onEnter, onLeave, onClose, t }: { code: HTMLElement; onEnter: () => void; onLeave: (event: PointerEvent) => void; onClose: () => void; t: T }) {
  const anchor = useRef<HTMLElement | null>(code)
  const panel = useRef<HTMLDivElement>(null)
  const style = useAnchorStyle()
  const name = style['--anchor']
  // The code is Markdown output, which carries no class of ours, so it is named an anchor directly while the control shows.
  useLayoutEffect(() => {
    code.style.setProperty('anchor-name', name)
    return () => { code.style.removeProperty('anchor-name') }
  }, [code, name])
  useDismissOnOutsidePointer(anchor, true, open => { if (!open) onClose() }, panel)
  return createPortal(<MenuSurface ref={panel} compact className={css.inlineCopy} style={style} onPointerEnter={onEnter} onPointerLeave={onLeave}>
    <CopyButton text={code.textContent ?? ''} t={t} />
  </MenuSurface>, document.body)
}

/**
 * Assistant Markdown with a copy control for the inline code under the pointer, as code blocks have their own.
 * A touch keeps the control until the next press elsewhere or a change of `source`, the Markdown drawn. A streaming
 * reply offers none, since its last blocks are redrawn as text arrives.
 */
const MarkdownBody = memo(function MarkdownBody({ source, streaming, labels, t }: { source: string; streaming: boolean; labels: MarkdownLabels; t: T }) {
  const shown = useMemo(() => withoutRemoteImages(source, t('externalImage'), streaming), [source, streaming, t])
  // The control remounts for each piece, so it is placed from that piece. It reads the piece's text while
  // rendering, before new Markdown is committed, so new Markdown drops it in the same render.
  const [hovered, setHovered] = useState<{ readonly code: HTMLElement; readonly key: number }>()
  const [drawn, setDrawn] = useState(source)
  if (drawn !== source) { setDrawn(source); setHovered(undefined) }
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const cancel = () => { clearTimeout(timer.current) }
  const leave = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return
    cancel()
    timer.current = setTimeout(() => { setHovered(undefined) }, INLINE_COPY_GRACE_MS)
  }
  useEffect(() => cancel, [])
  useEffect(() => { if (streaming) setHovered(undefined) }, [streaming])
  return <div className={css.markdown}
    onPointerOver={event => {
      const code = streaming ? undefined : inlineCode(event.target)
      if (!code) return
      cancel()
      setHovered(current => current?.code === code ? current : { code, key: (current?.key ?? 0) + 1 })
    }}
    onPointerOut={event => {
      const code = hovered?.code
      if (code && inlineCode(event.target) === code && !(event.relatedTarget instanceof Node && code.contains(event.relatedTarget))) leave(event)
    }}>
    <MarkdownText text={shown} streaming={streaming} labels={labels} />
    {hovered && <InlineCodeCopy key={hovered.key} code={hovered.code} onEnter={cancel} onLeave={leave} onClose={() => { setHovered(undefined) }} t={t} />}
  </div>
})

/** @returns a renderer for assistant Markdown with remote images shown as links and copyable inline code. */
export function useMarkdown(t: T): (text: string, streaming?: boolean) => ReactNode {
  const labels = useMemo(() => ({ code: { copyLabel: t('copy'), copiedLabel: t('copied') }, footnotes: t('footnotes') }), [t])
  return (text, streaming = false) => <MarkdownBody source={text} streaming={streaming} labels={labels} t={t} />
}
