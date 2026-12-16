// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it } from 'vitest'

/** Beluga's stylesheet, with each `min(N, 100%)` as N: jsdom drops a width that uses `min()`. */
const beluga = readFileSync('packages/plugin/src/client/PersonalChat.module.css', 'utf8').replaceAll(/min\((\d+px), 100%\)/gu, '$1')
/** The Harness rules that meet Beluga's on one element: the Modal's card, and the Markdown text inside a reply. */
const harness = `
.harness-dialog { gap: 20px; width: 380px; padding: 0 0 24px; }
.harness-markdown h2, .harness-markdown h3 { margin: 32px 0 16px; font-size: 19px; font-weight: 700; }
.harness-markdown p { margin: 16px 0; }`

afterEach(() => { document.head.replaceChildren(); document.body.replaceChildren() })

// Harness 0.2 loads its component styles before Beluga's, 0.3 after them; Beluga must look the same on both.
describe.each([['before', [harness, beluga]], ['after', [beluga, harness]]] as const)('with the Harness component styles loaded %s Beluga\'s', (_order, sheets) => {
  /** Draw markup under both stylesheets and read one element's computed style. */
  const styleOf = (markup: string, selector: string): CSSStyleDeclaration => {
    for (const text of sheets) document.head.appendChild(Object.assign(document.createElement('style'), { textContent: text }))
    document.body.innerHTML = markup
    return getComputedStyle(document.querySelector(selector)!)
  }

  it('sizes the settings and preview dialogs itself', () => {
    const settings = styleOf('<div class="harness-dialog settingsDialog"></div>', 'div')
    expect([settings.width, settings.paddingBottom]).toEqual(['860px', '0px'])
    expect(styleOf('<div class="harness-dialog previewDialog"></div>', 'div').width).toBe('920px')
  })

  it('leaves the headings inside a reply to the Harness and keeps its own page headings', () => {
    const page = '<div class="page"><h2 id="own">Title</h2><div class="markdown"><div class="harness-markdown"><h3 id="reply">Reply</h3></div></div></div>'
    const reply = styleOf(page, '#reply')
    expect([reply.fontSize, reply.fontWeight, reply.marginTop]).toEqual(['19px', '700', '32px'])
    const own = styleOf(page, '#own')
    expect([own.fontSize, own.fontWeight, own.marginTop]).toEqual(['18px', '500', '0px'])
  })

  it('keeps the Memory Summary denser than a reply', () => {
    const summary = '<div class="summaryText"><div class="markdown"><div class="harness-markdown"><p>First</p><h2>Topic</h2><h3>Detail</h3></div></div></div>'
    expect([styleOf(summary, 'h2').marginTop, styleOf(summary, 'h2').fontSize]).toEqual(['22px', '18px'])
    expect([styleOf(summary, 'h3').marginTop, styleOf(summary, 'h3').fontSize]).toEqual(['0px', '14px'])
    expect(styleOf(summary, 'p').marginBottom).toBe('10px')
  })
})
