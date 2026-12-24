import { type SVGProps, useId } from 'react'

export interface TableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorted: the three rows turn into solid bars, long, short and middling; the long one is too heavy for its place
// and sinks past the short one, then past the middling one, and thuds down at the bottom: smallest first. The bars
// run out and the grid is ruled again.
const css = `
.la-table .la-table__fx-long, .la-table .la-table__fx-short, .la-table .la-table__fx-mid { opacity: 0; }
.la-table .la-table__fx-long { transform-box: view-box; transform-origin: 5px 6.5px; }
.la-table .la-table__fx-short { transform-box: view-box; transform-origin: 5px 6.5px; }
.la-table .la-table__fx-mid { transform-box: view-box; transform-origin: 5px 6.5px; }
.la-table:hover .la-table__fx-long, .la-table.la-on .la-table__fx-long { animation: la-table-long 1.2s both; }
.la-table:hover .la-table__fx-short, .la-table.la-on .la-table__fx-short { animation: la-table-short 1.2s both; }
.la-table:hover .la-table__fx-mid, .la-table.la-on .la-table__fx-mid { animation: la-table-mid 1.2s both; }
.la-table:hover .la-table__across, .la-table.la-on .la-table__across { animation: la-table-across 1.2s both; }
.la-table:hover .la-table__down, .la-table.la-on .la-table__down { animation: la-table-down 1.2s both; }
.la-table:hover .la-table__all, .la-table.la-on .la-table__all { animation: la-table-all 1.2s both; }
@keyframes la-table-long {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33%, 24.17% { opacity: 1; transform: translateY(0px) scaleX(1); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  37.5%, 43.33% { opacity: 1; transform: translateY(5.5px) scaleX(1); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  56.67%, 75% { opacity: 1; transform: translateY(11px) scaleX(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; transform: translateY(11px) scaleX(0.03); animation-timing-function: steps(1, end); }
  84.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-short {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33%, 8.33% { opacity: 1; transform: translateY(5.5px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  19.17%, 24.17% { opacity: 1; transform: translateY(5.5px) scaleX(0.321); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  37.5%, 71.67% { opacity: 1; transform: translateY(0px) scaleX(0.321); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.83% { opacity: 1; transform: translateY(0px) scaleX(0.03); animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-mid {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33%, 8.33% { opacity: 1; transform: translateY(11px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  19.17%, 43.33% { opacity: 1; transform: translateY(11px) scaleX(0.643); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  56.67%, 73.33% { opacity: 1; transform: translateY(5.5px) scaleX(0.643); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.5% { opacity: 1; transform: translateY(5.5px) scaleX(0.03); animation-timing-function: steps(1, end); }
  82.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-across {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  84.33% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.83%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-table-down {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.33% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  99.17%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-table-all {
  0% { transform: none; animation-timing-function: steps(1, end); }
  56.67% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  60.42% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  64.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-table .la-table__fx-long, .la-table .la-table__fx-short, .la-table .la-table__fx-mid, .la-table .la-table__across, .la-table .la-table__down, .la-table .la-table__all { animation: none !important; } }
`

export function TableIcon({ size = 24, animate, className, ...props }: TableIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const passingId = `la-table-passing-${uid}`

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
      className={`la-table${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={passingId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-table__fx-short" fill="#000" stroke="#000" vectorEffect="non-scaling-stroke" d="M5.7 5h12.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-12.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7z" />
          <path className="la-table__fx-mid" fill="#000" stroke="#000" vectorEffect="non-scaling-stroke" d="M5.7 5h12.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-12.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7z" />
        </mask>
      </defs>
      <g className="la-table__all">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-table__across" pathLength={1} d="M3 9h18" />
        <path className="la-table__across" pathLength={1} d="M3 15h18" />
        <path className="la-table__down" pathLength={1} d="M12 3v18" />
        <g mask={`url(#${passingId})`}>
          <path className="la-table__fx-long" fill="currentColor" stroke="none" d="M5.7 5h12.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-12.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7z" />
        </g>
        <path className="la-table__fx-short" fill="currentColor" stroke="none" d="M5.7 5h12.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-12.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7z" />
        <path className="la-table__fx-mid" fill="currentColor" stroke="none" d="M5.7 5h12.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-12.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7z" />
      </g>
    </svg>
  )
}

export default TableIcon
