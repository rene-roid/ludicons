import type { SVGProps } from 'react'

export interface ListSortDescendingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the rows are shuffled, with the longest at the bottom; then it climbs one place at a time, changing
// places with each shorter row it meets, until it knocks against the top.
const css = `
.la-list-sort-descending:hover .la-list-sort-descending__list, .la-list-sort-descending.la-on .la-list-sort-descending__list { animation: la-list-sort-descending-list 1s both; }
.la-list-sort-descending:hover .la-list-sort-descending__long, .la-list-sort-descending.la-on .la-list-sort-descending__long { animation: la-list-sort-descending-long 1s both; }
.la-list-sort-descending:hover .la-list-sort-descending__short, .la-list-sort-descending.la-on .la-list-sort-descending__short { animation: la-list-sort-descending-short 1s both; }
.la-list-sort-descending:hover .la-list-sort-descending__mid, .la-list-sort-descending.la-on .la-list-sort-descending__mid { animation: la-list-sort-descending-mid 1s both; }
@keyframes la-list-sort-descending-list {
  0%, 79.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.5% { transform: translateY(-1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-list-sort-descending-long {
  0% { transform: none; animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  26%, 35% { transform: translateY(14px); animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  53%, 62% { transform: translateY(7px); animation-timing-function: cubic-bezier(.75, 0, .5, 1); }
  79.5%, 100% { transform: none; }
}
@keyframes la-list-sort-descending-short {
  0% { transform: none; animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  26%, 35% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  53%, 100% { transform: none; }
}
@keyframes la-list-sort-descending-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  26%, 62% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.75, 0, .5, 1); }
  79.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-sort-descending .la-list-sort-descending__list, .la-list-sort-descending .la-list-sort-descending__long, .la-list-sort-descending .la-list-sort-descending__short, .la-list-sort-descending .la-list-sort-descending__mid { animation: none !important; } }
`

export function ListSortDescendingIcon({ size = 24, animate, className, ...props }: ListSortDescendingIconProps) {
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
      className={`la-list-sort-descending${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-list-sort-descending__list">
        <path className="la-list-sort-descending__mid" d="M15 12H3" />
        <path className="la-list-sort-descending__long" d="M3 5h18" />
        <path className="la-list-sort-descending__short" d="M9 19H3" />
      </g>
    </svg>
  )
}

export default ListSortDescendingIcon
