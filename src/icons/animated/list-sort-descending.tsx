import type { SVGProps } from 'react'

export interface ListSortDescendingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the rows are shuffled, with the longest at the bottom; then it climbs one place at a time, changing
// places with each shorter row it meets, until it comes to rest at the top.
const css = `
.la-list-sort-descending:hover .la-list-sort-descending__long, .la-list-sort-descending.la-on .la-list-sort-descending__long { animation: la-list-sort-descending-long 1s both; }
.la-list-sort-descending:hover .la-list-sort-descending__short, .la-list-sort-descending.la-on .la-list-sort-descending__short { animation: la-list-sort-descending-short 1s both; }
.la-list-sort-descending:hover .la-list-sort-descending__mid, .la-list-sort-descending.la-on .la-list-sort-descending__mid { animation: la-list-sort-descending-mid 1s both; }
@keyframes la-list-sort-descending-long {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  26%, 32% { transform: translateY(14px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  55%, 61% { transform: translateY(7px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-list-sort-descending-short {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  26%, 32% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  55%, 100% { transform: none; }
}
@keyframes la-list-sort-descending-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  26%, 61% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-sort-descending .la-list-sort-descending__long, .la-list-sort-descending .la-list-sort-descending__short, .la-list-sort-descending .la-list-sort-descending__mid { animation: none !important; } }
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
      <path className="la-list-sort-descending__mid" d="M15 12H3" />
      <path className="la-list-sort-descending__long" d="M3 5h18" />
      <path className="la-list-sort-descending__short" d="M9 19H3" />
    </svg>
  )
}

export default ListSortDescendingIcon
