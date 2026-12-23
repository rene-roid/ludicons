import type { SVGProps } from 'react'

export interface ListFilterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sifted: the rows lift, then pour down through the filter one slot each, narrowing as they go: the last one drips out of
// the bottom, the middle one takes its place, the top one takes the middle's, and a fresh wide row opens at the top.
const css = `
.la-list-filter .la-list-filter__fx-next { opacity: 0; }
.la-list-filter:hover .la-list-filter__row-3, .la-list-filter.la-on .la-list-filter__row-3 { animation: la-list-filter-out .95s linear both; }
.la-list-filter:hover .la-list-filter__row-2, .la-list-filter.la-on .la-list-filter__row-2 { animation: la-list-filter-narrow .95s linear both; }
.la-list-filter:hover .la-list-filter__row-1, .la-list-filter.la-on .la-list-filter__row-1 { animation: la-list-filter-sift .95s linear both; }
.la-list-filter:hover .la-list-filter__fx-next, .la-list-filter.la-on .la-list-filter__fx-next { animation: la-list-filter-refill .95s linear both; }
@keyframes la-list-filter-out {
  0% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16% { transform: translateY(-1.5px); opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .6); }
  34% { transform: translateY(3px); opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  34.1%, 99.9% { transform: none; opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-filter-narrow {
  0%, 4% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translateY(-1.5px); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .6); }
  42%, 99.9% { transform: translateY(7px); stroke-dasharray: .5 2; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-filter-sift {
  0%, 8% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: translateY(-1.5px); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .6); }
  50%, 99.9% { transform: translateY(7px); stroke-dasharray: .6 2; stroke-dashoffset: -.2; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-filter-refill {
  0%, 52% { opacity: 0; stroke-dasharray: .1 2; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  52.1% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  94%, 99.9% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-filter .la-list-filter__row-3, .la-list-filter .la-list-filter__row-2, .la-list-filter .la-list-filter__row-1, .la-list-filter .la-list-filter__fx-next { animation: none !important; } }
`

export function ListFilterIcon({ size = 24, animate, className, ...props }: ListFilterIconProps) {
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
      className={`la-list-filter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-filter__row-1" pathLength={1} d="M2 5h20" />
      <path className="la-list-filter__row-2" pathLength={1} d="M6 12h12" />
      <path className="la-list-filter__row-3" pathLength={1} d="M9 19h6" />
      {/* the next row to be sifted; it stands in for the top one until the last frame */}
      <path className="la-list-filter__fx-next" pathLength={1} d="M2 5h20" />
    </svg>
  )
}

export default ListFilterIcon
