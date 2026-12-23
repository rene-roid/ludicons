import type { SVGProps } from 'react'

export interface ClipboardPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add a row: the plus comes apart into two lines of a list, its crossbar rising and its upright turning flat
// below, and a new row is written into the space between them. Then they close up into the plus again.
const css = `
.la-clipboard-plus .la-clipboard-plus__up { transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-plus .la-clipboard-plus__fx-new { opacity: 0; }
.la-clipboard-plus:hover .la-clipboard-plus__bar, .la-clipboard-plus.la-on .la-clipboard-plus__bar { animation: la-clipboard-plus-bar 1.15s both; }
.la-clipboard-plus:hover .la-clipboard-plus__up, .la-clipboard-plus.la-on .la-clipboard-plus__up { animation: la-clipboard-plus-up 1.15s both; }
.la-clipboard-plus:hover .la-clipboard-plus__fx-new, .la-clipboard-plus.la-on .la-clipboard-plus__fx-new { animation: la-clipboard-plus-new 1.15s both; }
@keyframes la-clipboard-plus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26%, 66% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-clipboard-plus-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26%, 66% { transform: translateY(4px) rotate(90deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-clipboard-plus-new {
  0%, 31.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  48%, 62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-plus .la-clipboard-plus__bar, .la-clipboard-plus .la-clipboard-plus__up, .la-clipboard-plus .la-clipboard-plus__fx-new { animation: none !important; } }
`

export function ClipboardPlusIcon({ size = 24, animate, className, ...props }: ClipboardPlusIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-clipboard-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path className="la-clipboard-plus__bar" d="M9 14h6" />
      <path className="la-clipboard-plus__up" d="M12 17v-6" />
      <path className="la-clipboard-plus__fx-new" pathLength={1} d="M9 14h6" />
    </svg>
  )
}

export default ClipboardPlusIcon
