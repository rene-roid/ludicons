import type { SVGProps } from 'react'

export interface ListStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved to the top: the last row slides into the pipe, is squeezed up it and round the bend as a fat lump, and
// while the other rows drop down a place, it is spat out through the arrowhead as the new first row.
const css = `
.la-list-start .la-list-start__fx-grow, .la-list-start .la-list-start__fx-parcel { opacity: 0; }
.la-list-start:hover .la-list-start__fx-parcel, .la-list-start.la-on .la-list-start__fx-parcel { animation: la-list-start-parcel 0.98s both; }
.la-list-start:hover .la-list-start__row-1, .la-list-start.la-on .la-list-start__row-1 { animation: la-list-start-row-1 0.98s both; }
.la-list-start:hover .la-list-start__fx-grow, .la-list-start.la-on .la-list-start__fx-grow { animation: la-list-start-grow 0.98s both; }
.la-list-start:hover .la-list-start__row-2, .la-list-start.la-on .la-list-start__row-2 { animation: la-list-start-row-2 0.98s both; }
.la-list-start:hover .la-list-start__row-3, .la-list-start.la-on .la-list-start__row-3 { animation: la-list-start-row-3 0.98s both; }
.la-list-start:hover .la-list-start__pipe, .la-list-start.la-on .la-list-start__pipe { animation: la-list-start-pipe 0.98s both; }
@keyframes la-list-start-parcel {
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
@keyframes la-list-start-row-1 {
  0%, 30.61% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.1% { opacity: 1; transform: translateY(7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55.51% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  86.73%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-start-grow {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.54; animation-timing-function: steps(1, end); }
  55.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.54; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  71.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  86.73%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-start-row-2 {
  0%, 26.53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.02% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  86.73%, 100% { opacity: 1; transform: none; }
}
@keyframes la-list-start-row-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.06% { opacity: 0; animation-timing-function: steps(1, end); }
  86.73%, 100% { opacity: 1; }
}
@keyframes la-list-start-pipe {
  0%, 60.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.33% { transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-start .la-list-start__fx-parcel, .la-list-start .la-list-start__row-1, .la-list-start .la-list-start__fx-grow, .la-list-start .la-list-start__row-2, .la-list-start .la-list-start__row-3, .la-list-start .la-list-start__pipe { animation: none !important; } }
`

export function ListStartIcon({ size = 24, animate, className, ...props }: ListStartIconProps) {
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
      className={`la-list-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-start__row-1" pathLength={1} d="M3 5h6" />
      <path className="la-list-start__row-2" d="M3 12h13" />
      <path className="la-list-start__row-3" d="M3 19h13" />
      <path className="la-list-start__fx-grow" pathLength={1} d="M3 12h13" />
      <g className="la-list-start__pipe">
        <path d="m16 8-3-3 3-3" />
      </g>
      <path d="M21 19V7a2 2 0 0 0-2-2h-6" />
      <path className="la-list-start__fx-parcel" d="M3 19h18V7a2 2 0 0 0-2-2H3" />
    </svg>
  )
}

export default ListStartIcon
