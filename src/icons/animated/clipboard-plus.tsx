import type { SVGProps } from 'react'

export interface ClipboardPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added: the plus is lifted off the board, tilted, and slapped back on from the side, which sends the board swinging from
// its clip.
const css = `
.la-clipboard-plus .la-clipboard-plus__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-plus .la-clipboard-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-clipboard-plus:hover .la-clipboard-plus__board, .la-clipboard-plus.la-on .la-clipboard-plus__board { animation: la-clipboard-plus-board 1.1s both; }
.la-clipboard-plus:hover .la-clipboard-plus__plus, .la-clipboard-plus.la-on .la-clipboard-plus__plus { animation: la-clipboard-plus-plus 1.1s both; }
@keyframes la-clipboard-plus-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.15, .7, .4, 1); }
  51% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  20%, 26% { transform: translate(-2.2px, -2.2px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-plus .la-clipboard-plus__board, .la-clipboard-plus .la-clipboard-plus__plus { animation: none !important; } }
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
      <g className="la-clipboard-plus__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <g className="la-clipboard-plus__plus">
          <path d="M9 14h6" />
          <path d="M12 17v-6" />
        </g>
      </g>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    </svg>
  )
}

export default ClipboardPlusIcon
