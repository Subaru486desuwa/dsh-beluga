/**
 * CSS anchor positioning for a panel drawn in a body portal. The trigger's class sets
 * `anchor-name: var(--anchor)` and the panel's class sets `position-anchor: var(--anchor)`, so the
 * browser keeps the panel beside its trigger while the page scrolls or resizes.
 */
import { useId, type CSSProperties } from 'react'

/** The anchor name one trigger and its panel share. */
export type AnchorStyle = CSSProperties & Record<'--anchor', string>

/**
 * @returns a style naming an anchor unique to this component instance. Both the trigger and the
 * panel take it: a panel in a body portal does not inherit the trigger's value.
 */
export function useAnchorStyle(): AnchorStyle {
  // An id may hold characters a CSS dashed identifier cannot.
  return { '--anchor': '--personal-chat-' + useId().replaceAll(/[^\w-]/gu, '') }
}
