import type { SVGProps } from 'react'

export interface ClipboardListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Listed: the board is pulled aside where it hangs from its clip and the two lines are drawn back to their first letter;
// then it swings and the lines are written out again, one after the other.
const css = `
.la-clipboard-list .la-clipboard-list__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-list:hover .la-clipboard-list__board, .la-clipboard-list.la-on .la-clipboard-list__board { animation: la-clipboard-list-board 1.1s both; }
.la-clipboard-list:hover .la-clipboard-list__line1, .la-clipboard-list.la-on .la-clipboard-list__line1 { animation: la-clipboard-list-line1 1.1s both; }
.la-clipboard-list:hover .la-clipboard-list__line2, .la-clipboard-list.la-on .la-clipboard-list__line2 { animation: la-clipboard-list-line2 1.1s both; }
@keyframes la-clipboard-list-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-list-line1 {
  0%, 0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clipboard-list-line2 {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-list .la-clipboard-list__board, .la-clipboard-list .la-clipboard-list__line1, .la-clipboard-list .la-clipboard-list__line2 { animation: none !important; } }
`

export function ClipboardListIcon({ size = 24, animate, className, ...props }: ClipboardListIconProps) {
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
      className={`la-clipboard-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-list__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path className="la-clipboard-list__line1" pathLength={1} d="M12 11h4" />
        <path className="la-clipboard-list__line2" pathLength={1} d="M12 16h4" />
        <path d="M8 11h.01" />
        <path d="M8 16h.01" />
      </g>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    </svg>
  )
}

export default ClipboardListIcon
