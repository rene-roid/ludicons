import type { SVGProps } from 'react'

export interface ListSortAscendingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorting: the rows are shuffled, with the longest on top; then it sinks one place at a time, changing places with
// each shorter row it meets, until it lands with a thud at the bottom.
const css = `
.la-list-sort-ascending:hover .la-list-sort-ascending__list, .la-list-sort-ascending.la-on .la-list-sort-ascending__list { animation: la-list-sort-ascending-list 1s both; }
.la-list-sort-ascending:hover .la-list-sort-ascending__long, .la-list-sort-ascending.la-on .la-list-sort-ascending__long { animation: la-list-sort-ascending-long 1s both; }
.la-list-sort-ascending:hover .la-list-sort-ascending__short, .la-list-sort-ascending.la-on .la-list-sort-ascending__short { animation: la-list-sort-ascending-short 1s both; }
.la-list-sort-ascending:hover .la-list-sort-ascending__mid, .la-list-sort-ascending.la-on .la-list-sort-ascending__mid { animation: la-list-sort-ascending-mid 1s both; }
@keyframes la-list-sort-ascending-list {
  0%, 79.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.5% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-list-sort-ascending-long {
  0% { transform: none; animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  26%, 35% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  53%, 62% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.75, 0, .5, 1); }
  79.5%, 100% { transform: none; }
}
@keyframes la-list-sort-ascending-short {
  0% { transform: none; animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  26%, 35% { transform: translateY(7px); animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  53%, 100% { transform: none; }
}
@keyframes la-list-sort-ascending-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.75, 0, .25, 1); }
  26%, 62% { transform: translateY(7px); animation-timing-function: cubic-bezier(.75, 0, .5, 1); }
  79.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-sort-ascending .la-list-sort-ascending__list, .la-list-sort-ascending .la-list-sort-ascending__long, .la-list-sort-ascending .la-list-sort-ascending__short, .la-list-sort-ascending .la-list-sort-ascending__mid { animation: none !important; } }
`

export function ListSortAscendingIcon({ size = 24, animate, className, ...props }: ListSortAscendingIconProps) {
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
      className={`la-list-sort-ascending${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-list-sort-ascending__list">
        <path className="la-list-sort-ascending__long" d="M3 19h18" />
        <path className="la-list-sort-ascending__mid" d="M15 12H3" />
        <path className="la-list-sort-ascending__short" d="M9 5H3" />
      </g>
    </svg>
  )
}

export default ListSortAscendingIcon
