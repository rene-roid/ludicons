import type { SVGProps } from 'react'

export interface ListEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved to the end: the first row slides into the pipe, is squeezed round the bend and down it as a fat lump, and while the
// other rows move up a place, it is spat out through the arrowhead as the new last row, the mirror of list-start.
const css = `
.la-list-end .la-list-end__fx-grow, .la-list-end .la-list-end__fx-parcel { opacity: 0; }
.la-list-end:hover .la-list-end__fx-parcel, .la-list-end.la-on .la-list-end__fx-parcel { animation: la-list-end-parcel 0.98s both; }
.la-list-end:hover .la-list-end__row-1, .la-list-end.la-on .la-list-end__row-1 { animation: la-list-end-row-1 0.98s both; }
.la-list-end:hover .la-list-end__row-2, .la-list-end.la-on .la-list-end__row-2 { animation: la-list-end-row-2 0.98s both; }
.la-list-end:hover .la-list-end__row-3, .la-list-end.la-on .la-list-end__row-3 { animation: la-list-end-row-3 0.98s both; }
.la-list-end:hover .la-list-end__fx-grow, .la-list-end.la-on .la-list-end__fx-grow { animation: la-list-end-grow 0.98s both; }
.la-list-end:hover .la-list-end__head, .la-list-end.la-on .la-list-end__head { animation: la-list-end-head 0.98s both; }
@keyframes la-list-end-parcel {
  0% { opacity: 0; stroke-dasharray: 13 99; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  3.061% { opacity: 1; stroke-dasharray: 13 99; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  23.469% { opacity: 1; stroke-dasharray: 5 99; stroke-dashoffset: -19; stroke-width: 2.6; animation-timing-function: linear; }
  26.531% { opacity: 1; stroke-dasharray: 3.4 99; stroke-dashoffset: -21.5; stroke-width: 3.8; animation-timing-function: linear; }
  47% { opacity: 1; stroke-dasharray: 3.6 99; stroke-dashoffset: -29.6; stroke-width: 3.8; animation-timing-function: linear; }
  57.143% { opacity: 1; stroke-dasharray: 5 99; stroke-dashoffset: -33.6; stroke-width: 2; animation-timing-function: linear; }
  63.265% { opacity: 1; stroke-dasharray: 5 99; stroke-dashoffset: -37.2; stroke-width: 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  86.735% { opacity: 1; stroke-dasharray: 6 99; stroke-dashoffset: -43.14; stroke-width: 2; animation-timing-function: steps(1, end); }
  87.143%, 100% { opacity: 0; stroke-dasharray: 6 99; stroke-dashoffset: -43.14; stroke-width: 2; }
}
@keyframes la-list-end-row-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.061% { opacity: 0; animation-timing-function: steps(1, end); }
  86.735%, 100% { opacity: 1; }
}
@keyframes la-list-end-row-2 {
  0%, 26.531% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.02% { transform: translateY(-7px); animation-timing-function: steps(1, end); }
  86.735%, 100% { transform: none; }
}
@keyframes la-list-end-row-3 {
  0%, 30.612% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.102% { opacity: 1; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  55.51% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  86.735%, 100% { opacity: 1; transform: none; }
}
@keyframes la-list-end-grow {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .54; animation-timing-function: steps(1, end); }
  55.102% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .54; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  71.429% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  86.735%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-end-head {
  0%, 60.204% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.327% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.735%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-end .la-list-end__fx-parcel, .la-list-end .la-list-end__row-1, .la-list-end .la-list-end__row-2, .la-list-end .la-list-end__row-3, .la-list-end .la-list-end__fx-grow, .la-list-end .la-list-end__head { animation: none !important; } }
`

export function ListEndIcon({ size = 24, animate, className, ...props }: ListEndIconProps) {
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
      className={`la-list-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-end__row-1" d="M16 5H3" />
      <path className="la-list-end__row-2" d="M16 12H3" />
      <path className="la-list-end__row-3" d="M9 19H3" />
      <path className="la-list-end__fx-grow" pathLength={1} d="M3 12h13" />
      <path className="la-list-end__head" d="m16 16-3 3 3 3" />
      <path d="M21 5v12a2 2 0 0 1-2 2h-6" />
      <path className="la-list-end__fx-parcel" d="M3 5h18v12a2 2 0 0 1-2 2H3" />
    </svg>
  )
}

export default ListEndIcon
