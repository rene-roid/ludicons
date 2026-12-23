import type { SVGProps } from 'react'

export interface ClipboardMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tilted and knocked: the board hangs from its clip and is pulled aside, the minus slides down the slope and hits the
// side wall, and the blow sends the board swinging the other way while the minus slides back to the middle.
const css = `
.la-clipboard-minus .la-clipboard-minus__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-minus:hover .la-clipboard-minus__board, .la-clipboard-minus.la-on .la-clipboard-minus__board { animation: la-clipboard-minus-board 1.1s both; }
.la-clipboard-minus:hover .la-clipboard-minus__minus, .la-clipboard-minus.la-on .la-clipboard-minus__minus { animation: la-clipboard-minus-minus 1.1s both; }
@keyframes la-clipboard-minus-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.15, .7, .4, 1); }
  51% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-minus-minus {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: translateX(3.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-minus .la-clipboard-minus__board, .la-clipboard-minus .la-clipboard-minus__minus { animation: none !important; } }
`

export function ClipboardMinusIcon({ size = 24, animate, className, ...props }: ClipboardMinusIconProps) {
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
      className={`la-clipboard-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-minus__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path className="la-clipboard-minus__minus" d="M9 14h6" />
      </g>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    </svg>
  )
}

export default ClipboardMinusIcon
