import type { SVGProps } from 'react'

export interface GridLinesVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming in on a grid, upright: the two lines pinch in, then rush apart towards the edges; a finer line appears
// between them, the old pair passes out of view and the new line splits into the next pair, right where the first
// was.
const css = `
.la-grid-lines-vertical .la-grid-lines-vertical__fx-left, .la-grid-lines-vertical .la-grid-lines-vertical__fx-right { opacity: 0; }
.la-grid-lines-vertical:hover .la-grid-lines-vertical__fx-left, .la-grid-lines-vertical.la-on .la-grid-lines-vertical__fx-left { animation: la-grid-lines-vertical-left-out 1.05s both; }
.la-grid-lines-vertical:hover .la-grid-lines-vertical__left, .la-grid-lines-vertical.la-on .la-grid-lines-vertical__left { animation: la-grid-lines-vertical-left-in 1.05s both; }
.la-grid-lines-vertical:hover .la-grid-lines-vertical__fx-right, .la-grid-lines-vertical.la-on .la-grid-lines-vertical__fx-right { animation: la-grid-lines-vertical-right-out 1.05s both; }
.la-grid-lines-vertical:hover .la-grid-lines-vertical__right, .la-grid-lines-vertical.la-on .la-grid-lines-vertical__right { animation: la-grid-lines-vertical-right-in 1.05s both; }
@keyframes la-grid-lines-vertical-left-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateX(1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateX(-5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateX(-7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateX(-7px); }
}
@keyframes la-grid-lines-vertical-left-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateX(3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateX(3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@keyframes la-grid-lines-vertical-right-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateX(-1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateX(5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateX(7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateX(7px); }
}
@keyframes la-grid-lines-vertical-right-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateX(-3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateX(-3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-lines-vertical .la-grid-lines-vertical__fx-left, .la-grid-lines-vertical .la-grid-lines-vertical__left, .la-grid-lines-vertical .la-grid-lines-vertical__fx-right, .la-grid-lines-vertical .la-grid-lines-vertical__right { animation: none !important; } }
`

export function GridLinesVerticalIcon({ size = 24, animate, className, ...props }: GridLinesVerticalIconProps) {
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
      className={`la-grid-lines-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-grid-lines-vertical__fx-left" d="M9 3v18" />
      <path className="la-grid-lines-vertical__fx-right" d="M15 3v18" />
      <path className="la-grid-lines-vertical__left" d="M9 3v18" />
      <path className="la-grid-lines-vertical__right" d="M15 3v18" />
    </svg>
  )
}

export default GridLinesVerticalIcon
