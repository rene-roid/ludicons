import type { SVGProps } from 'react'

export interface GridLinesHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming in on a grid: the two lines pinch in, then rush apart towards the edges; a finer line appears between
// them, the old pair passes out of view and the new line splits into the next pair, right where the first was.
const css = `
.la-grid-lines-horizontal .la-grid-lines-horizontal__fx-top, .la-grid-lines-horizontal .la-grid-lines-horizontal__fx-bottom { opacity: 0; }
.la-grid-lines-horizontal:hover .la-grid-lines-horizontal__fx-top, .la-grid-lines-horizontal.la-on .la-grid-lines-horizontal__fx-top { animation: la-grid-lines-horizontal-top-out 1.05s both; }
.la-grid-lines-horizontal:hover .la-grid-lines-horizontal__top, .la-grid-lines-horizontal.la-on .la-grid-lines-horizontal__top { animation: la-grid-lines-horizontal-top-in 1.05s both; }
.la-grid-lines-horizontal:hover .la-grid-lines-horizontal__fx-bottom, .la-grid-lines-horizontal.la-on .la-grid-lines-horizontal__fx-bottom { animation: la-grid-lines-horizontal-bottom-out 1.05s both; }
.la-grid-lines-horizontal:hover .la-grid-lines-horizontal__bottom, .la-grid-lines-horizontal.la-on .la-grid-lines-horizontal__bottom { animation: la-grid-lines-horizontal-bottom-in 1.05s both; }
@keyframes la-grid-lines-horizontal-top-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateY(-7px); }
}
@keyframes la-grid-lines-horizontal-top-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateY(3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateY(3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateY(1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@keyframes la-grid-lines-horizontal-bottom-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12%, 14% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  38%, 50% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  58% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateY(7px); }
}
@keyframes la-grid-lines-horizontal-bottom-in {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 0; transform: translateY(-3px); animation-timing-function: steps(1, end); }
  32%, 52% { opacity: 1; transform: translateY(-3px); animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-lines-horizontal .la-grid-lines-horizontal__fx-top, .la-grid-lines-horizontal .la-grid-lines-horizontal__top, .la-grid-lines-horizontal .la-grid-lines-horizontal__fx-bottom, .la-grid-lines-horizontal .la-grid-lines-horizontal__bottom { animation: none !important; } }
`

export function GridLinesHorizontalIcon({ size = 24, animate, className, ...props }: GridLinesHorizontalIconProps) {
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
      className={`la-grid-lines-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-grid-lines-horizontal__fx-top" d="M3 9h18" />
      <path className="la-grid-lines-horizontal__fx-bottom" d="M3 15h18" />
      <path className="la-grid-lines-horizontal__top" d="M3 9h18" />
      <path className="la-grid-lines-horizontal__bottom" d="M3 15h18" />
    </svg>
  )
}

export default GridLinesHorizontalIcon
