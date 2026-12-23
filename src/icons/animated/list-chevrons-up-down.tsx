import type { SVGProps } from 'react'

export interface ListChevronsUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Expand all: the chevrons draw together while the outer rows gather onto the middle one, then the chevrons shoot apart and
// the rows burst open with them, stretched wide for a beat before they ease home. The rows skip the stretch where they
// would double up with the middle one.
const css = `
.la-list-chevrons-up-down:hover .la-list-chevrons-up-down__up, .la-list-chevrons-up-down.la-on .la-list-chevrons-up-down__up { animation: la-list-chevrons-up-down-push-up .95s linear both; }
.la-list-chevrons-up-down:hover .la-list-chevrons-up-down__down, .la-list-chevrons-up-down.la-on .la-list-chevrons-up-down__down { animation: la-list-chevrons-up-down-push-down .95s linear both; }
.la-list-chevrons-up-down:hover .la-list-chevrons-up-down__row-1, .la-list-chevrons-up-down.la-on .la-list-chevrons-up-down__row-1 { animation: la-list-chevrons-up-down-open-up .95s linear both; }
.la-list-chevrons-up-down:hover .la-list-chevrons-up-down__row-3, .la-list-chevrons-up-down.la-on .la-list-chevrons-up-down__row-3 { animation: la-list-chevrons-up-down-open-down .95s linear both; }
@keyframes la-list-chevrons-up-down-push-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32%, 46% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 74% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-list-chevrons-up-down-open-up {
  0% { transform: none; animation-timing-function: ease-in; }
  28% { transform: translateY(3px); animation-timing-function: steps(1, end); }
  28.1%, 46% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  46.1% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 74% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-list-chevrons-up-down-push-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32%, 46% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 74% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-list-chevrons-up-down-open-down {
  0% { transform: none; animation-timing-function: ease-in; }
  28% { transform: translateY(-3px); animation-timing-function: steps(1, end); }
  28.1%, 46% { transform: translateY(-7px); animation-timing-function: steps(1, end); }
  46.1% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 74% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-chevrons-up-down .la-list-chevrons-up-down__up, .la-list-chevrons-up-down .la-list-chevrons-up-down__down, .la-list-chevrons-up-down .la-list-chevrons-up-down__row-1, .la-list-chevrons-up-down .la-list-chevrons-up-down__row-3 { animation: none !important; } }
`

export function ListChevronsUpDownIcon({ size = 24, animate, className, ...props }: ListChevronsUpDownIconProps) {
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
      className={`la-list-chevrons-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-chevrons-up-down__row-1" d="M3 5h8" />
      <path d="M3 12h8" />
      <path className="la-list-chevrons-up-down__row-3" d="M3 19h8" />
      <path className="la-list-chevrons-up-down__up" d="m15 8 3-3 3 3" />
      <path className="la-list-chevrons-up-down__down" d="m15 16 3 3 3-3" />
    </svg>
  )
}

export default ListChevronsUpDownIcon
