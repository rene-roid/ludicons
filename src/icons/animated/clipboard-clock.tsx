import type { SVGProps } from 'react'

export interface ClipboardClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the clock's hands race round, the long one twice for the short one's once, while the board and the clock on it
// swing from the clip.
const css = `
.la-clipboard-clock .la-clipboard-clock__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-clock .la-clipboard-clock__fx-long { opacity: 0; transform-box: view-box; transform-origin: 17px 17.2px; }
.la-clipboard-clock .la-clipboard-clock__fx-short { opacity: 0; transform-box: view-box; transform-origin: 17px 17.2px; }
.la-clipboard-clock:hover .la-clipboard-clock__board, .la-clipboard-clock.la-on .la-clipboard-clock__board { animation: la-clipboard-clock-board 1.1s both; }
.la-clipboard-clock:hover .la-clipboard-clock__hands, .la-clipboard-clock.la-on .la-clipboard-clock__hands { animation: la-clipboard-clock-hands 1.1s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-long, .la-clipboard-clock.la-on .la-clipboard-clock__fx-long { animation: la-clipboard-clock-long 1.1s both; }
.la-clipboard-clock:hover .la-clipboard-clock__fx-short, .la-clipboard-clock.la-on .la-clipboard-clock__fx-short { animation: la-clipboard-clock-short 1.1s both; }
@keyframes la-clipboard-clock-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { transform: rotate(-4.5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-clock-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-clipboard-clock-long {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clipboard-clock-short {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-clock .la-clipboard-clock__board, .la-clipboard-clock .la-clipboard-clock__hands, .la-clipboard-clock .la-clipboard-clock__fx-long, .la-clipboard-clock .la-clipboard-clock__fx-short { animation: none !important; } }
`

export function ClipboardClockIcon({ size = 24, animate, className, ...props }: ClipboardClockIconProps) {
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
      className={`la-clipboard-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-clock__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v2.512" />
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.516" />
        <circle cx="17" cy="17" r="5" />
        <path className="la-clipboard-clock__hands" d="M17 15.5v1.7l1 .625" />
        <path className="la-clipboard-clock__fx-long" d="M17 15v2.2" />
        <path className="la-clipboard-clock__fx-short" d="M17 17.2l1 .625" />
      </g>
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardClockIcon
