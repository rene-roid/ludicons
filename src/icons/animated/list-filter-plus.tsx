import type { SVGProps } from 'react'

export interface ListFilterPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more to sift: the rows lift, then pour down through the filter one slot each, narrowing as they go, and the plus is
// pressed to shoot a fresh row out into the empty top slot.
const css = `
.la-list-filter-plus .la-list-filter-plus__fx-sifted, .la-list-filter-plus .la-list-filter-plus__fx-next { opacity: 0; }
.la-list-filter-plus .la-list-filter-plus__plus { transform-box: view-box; transform-origin: 19px 5px; }
.la-list-filter-plus:hover .la-list-filter-plus__row-3, .la-list-filter-plus.la-on .la-list-filter-plus__row-3 { animation: la-list-filter-plus-out .95s linear both; }
.la-list-filter-plus:hover .la-list-filter-plus__row-2, .la-list-filter-plus.la-on .la-list-filter-plus__row-2 { animation: la-list-filter-plus-narrow .95s linear both; }
.la-list-filter-plus:hover .la-list-filter-plus__row-1, .la-list-filter-plus.la-on .la-list-filter-plus__row-1 { animation: la-list-filter-plus-leave .95s linear both; }
.la-list-filter-plus:hover .la-list-filter-plus__fx-sifted, .la-list-filter-plus.la-on .la-list-filter-plus__fx-sifted { animation: la-list-filter-plus-sift .95s linear both; }
.la-list-filter-plus:hover .la-list-filter-plus__fx-next, .la-list-filter-plus.la-on .la-list-filter-plus__fx-next { animation: la-list-filter-plus-refill .95s linear both; }
.la-list-filter-plus:hover .la-list-filter-plus__plus, .la-list-filter-plus.la-on .la-list-filter-plus__plus { animation: la-list-filter-plus-press .95s linear both; }
@keyframes la-list-filter-plus-out {
  0% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16% { transform: translateY(-1.5px); opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .6); }
  34% { transform: translateY(3px); opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  34.1%, 99.9% { transform: none; opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-filter-plus-narrow {
  0%, 4% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translateY(-1.5px); stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .6); }
  42%, 99.9% { transform: translateY(7px); stroke-dasharray: .5 2; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-filter-plus-leave {
  0%, 8% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: translateY(-1.5px); opacity: 1; animation-timing-function: steps(1, end); }
  28.1%, 99.9% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-list-filter-plus-sift {
  0%, 28% { transform: translateY(-8.5px); opacity: 0; stroke-dasharray: .625 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28.1% { transform: translateY(-8.5px); opacity: 1; stroke-dasharray: .625 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .6); }
  50%, 99.9% { transform: none; opacity: 1; stroke-dasharray: .75 2; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; stroke-dasharray: .75 2; stroke-dashoffset: -.25; }
}
@keyframes la-list-filter-plus-refill {
  0%, 58% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  58.1% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  95%, 99.9% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-list-filter-plus-press {
  0%, 30% { transform: none; animation-timing-function: ease-in; }
  44%, 56% { transform: scale(.66); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-filter-plus .la-list-filter-plus__row-3, .la-list-filter-plus .la-list-filter-plus__row-2, .la-list-filter-plus .la-list-filter-plus__row-1, .la-list-filter-plus .la-list-filter-plus__fx-sifted, .la-list-filter-plus .la-list-filter-plus__fx-next, .la-list-filter-plus .la-list-filter-plus__plus { animation: none !important; } }
`

export function ListFilterPlusIcon({ size = 24, animate, className, ...props }: ListFilterPlusIconProps) {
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
      className={`la-list-filter-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-filter-plus__row-1" d="M12 5H2" />
      <path className="la-list-filter-plus__row-2" pathLength={1} d="M6 12h12" />
      <path className="la-list-filter-plus__row-3" pathLength={1} d="M9 19h6" />
      {/* the top row on its way to the middle slot, and the fresh row behind it; they stand in until the last frame */}
      <path className="la-list-filter-plus__fx-sifted" pathLength={1} d="M2 12h16" />
      <path className="la-list-filter-plus__fx-next" pathLength={1} d="M12 5H2" />
      <g className="la-list-filter-plus__plus">
        <path d="M16 5h6" />
        <path d="M19 8V2" />
      </g>
    </svg>
  )
}

export default ListFilterPlusIcon
