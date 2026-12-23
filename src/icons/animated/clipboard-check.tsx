import type { SVGProps } from 'react'

export interface ClipboardCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the pen presses the tick back, leaning the board aside where it hangs from its clip, then flicks the long
// stroke out, and the flick sets the board swinging.
const css = `
.la-clipboard-check .la-clipboard-check__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-check:hover .la-clipboard-check__board, .la-clipboard-check.la-on .la-clipboard-check__board { animation: la-clipboard-check-board 1.1s both; }
.la-clipboard-check:hover .la-clipboard-check__tick, .la-clipboard-check.la-on .la-clipboard-check__tick { animation: la-clipboard-check-tick 1.1s both; }
.la-clipboard-check:hover .la-clipboard-check__mark, .la-clipboard-check.la-on .la-clipboard-check__mark { animation: la-clipboard-check-mark 1.1s both; }
@keyframes la-clipboard-check-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.15, .7, .4, 1); }
  51% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-check-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: translate(-1.2px, 1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44%, 54% { transform: translate(1.2px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-clipboard-check-mark {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-check .la-clipboard-check__board, .la-clipboard-check .la-clipboard-check__tick, .la-clipboard-check .la-clipboard-check__mark { animation: none !important; } }
`

export function ClipboardCheckIcon({ size = 24, animate, className, ...props }: ClipboardCheckIconProps) {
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
      className={`la-clipboard-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-check__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <g className="la-clipboard-check__tick">
          <path className="la-clipboard-check__mark" pathLength={1} d="m9 14 2 2 4-4" />
        </g>
      </g>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    </svg>
  )
}

export default ClipboardCheckIcon
