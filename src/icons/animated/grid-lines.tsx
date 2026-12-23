import type { SVGProps } from 'react'

export interface GridLinesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming in on a grid: the lines pinch in, then rush apart towards the edges; a finer cross appears in the middle
// of the opened cell, the old lines pass out of view and the cross splits into the next set of lines, right where
// the first set was.
const css = `
.la-grid-lines .la-grid-lines__fx-top, .la-grid-lines .la-grid-lines__fx-bottom, .la-grid-lines .la-grid-lines__fx-left, .la-grid-lines .la-grid-lines__fx-right { opacity: 0; }
.la-grid-lines:hover .la-grid-lines__fx-top, .la-grid-lines.la-on .la-grid-lines__fx-top { animation: la-grid-lines-top-out 1.05s both; }
.la-grid-lines:hover .la-grid-lines__top, .la-grid-lines.la-on .la-grid-lines__top { animation: la-grid-lines-top-in 1.05s both; }
.la-grid-lines:hover .la-grid-lines__fx-bottom, .la-grid-lines.la-on .la-grid-lines__fx-bottom { animation: la-grid-lines-bottom-out 1.05s both; }
.la-grid-lines:hover .la-grid-lines__bottom, .la-grid-lines.la-on .la-grid-lines__bottom { animation: la-grid-lines-bottom-in 1.05s both; }
.la-grid-lines:hover .la-grid-lines__fx-left, .la-grid-lines.la-on .la-grid-lines__fx-left { animation: la-grid-lines-left-out 1.05s both; }
.la-grid-lines:hover .la-grid-lines__left, .la-grid-lines.la-on .la-grid-lines__left { animation: la-grid-lines-left-in 1.05s both; }
.la-grid-lines:hover .la-grid-lines__fx-right, .la-grid-lines.la-on .la-grid-lines__fx-right { animation: la-grid-lines-right-out 1.05s both; }
.la-grid-lines:hover .la-grid-lines__right, .la-grid-lines.la-on .la-grid-lines__right { animation: la-grid-lines-right-in 1.05s both; }
@keyframes la-grid-lines-top-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateY(-7px); }
}
@keyframes la-grid-lines-top-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateY(3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateY(3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateY(1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@keyframes la-grid-lines-bottom-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateY(7px); }
}
@keyframes la-grid-lines-bottom-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateY(-3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateY(-3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@keyframes la-grid-lines-left-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateX(1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateX(-5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateX(-7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateX(-7px); }
}
@keyframes la-grid-lines-left-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateX(3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateX(3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@keyframes la-grid-lines-right-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateX(-1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateX(5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateX(7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateX(7px); }
}
@keyframes la-grid-lines-right-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateX(-3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateX(-3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-lines .la-grid-lines__fx-top, .la-grid-lines .la-grid-lines__top, .la-grid-lines .la-grid-lines__fx-bottom, .la-grid-lines .la-grid-lines__bottom, .la-grid-lines .la-grid-lines__fx-left, .la-grid-lines .la-grid-lines__left, .la-grid-lines .la-grid-lines__fx-right, .la-grid-lines .la-grid-lines__right { animation: none !important; } }
`

export function GridLinesIcon({ size = 24, animate, className, ...props }: GridLinesIconProps) {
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
      className={`la-grid-lines${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-grid-lines__fx-top" d="M3 9h18" />
      <path className="la-grid-lines__fx-bottom" d="M3 15h18" />
      <path className="la-grid-lines__fx-left" d="M9 3v18" />
      <path className="la-grid-lines__fx-right" d="M15 3v18" />
      <path className="la-grid-lines__top" d="M3 9h18" />
      <path className="la-grid-lines__bottom" d="M3 15h18" />
      <path className="la-grid-lines__left" d="M9 3v18" />
      <path className="la-grid-lines__right" d="M15 3v18" />
    </svg>
  )
}

export default GridLinesIcon
