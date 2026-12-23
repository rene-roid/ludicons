import type { SVGProps } from 'react'

export interface ListChevronsDownUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapse all: the chevrons open a little, then clap towards each other and the outer rows are slammed shut onto the
// middle one, leaving a single line; it stays shut for a beat and opens out again. The rows skip the stretch where they
// would double up with the middle one.
const css = `
.la-list-chevrons-down-up:hover .la-list-chevrons-down-up__down, .la-list-chevrons-down-up.la-on .la-list-chevrons-down-up__down { animation: la-list-chevrons-down-up-push-down .95s linear both; }
.la-list-chevrons-down-up:hover .la-list-chevrons-down-up__up, .la-list-chevrons-down-up.la-on .la-list-chevrons-down-up__up { animation: la-list-chevrons-down-up-push-up .95s linear both; }
.la-list-chevrons-down-up:hover .la-list-chevrons-down-up__row-1, .la-list-chevrons-down-up.la-on .la-list-chevrons-down-up__row-1 { animation: la-list-chevrons-down-up-shut-down .95s linear both; }
.la-list-chevrons-down-up:hover .la-list-chevrons-down-up__row-3, .la-list-chevrons-down-up.la-on .la-list-chevrons-down-up__row-3 { animation: la-list-chevrons-down-up-shut-up .95s linear both; }
@keyframes la-list-chevrons-down-up-push-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  34%, 54% { transform: translateY(2px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-list-chevrons-down-up-shut-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  32% { transform: translateY(3px); animation-timing-function: steps(1, end); }
  32.1%, 54% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  54.1% { transform: translateY(3px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-list-chevrons-down-up-push-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  34%, 54% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-list-chevrons-down-up-shut-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  32% { transform: translateY(-3px); animation-timing-function: steps(1, end); }
  32.1%, 54% { transform: translateY(-7px); animation-timing-function: steps(1, end); }
  54.1% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-chevrons-down-up .la-list-chevrons-down-up__down, .la-list-chevrons-down-up .la-list-chevrons-down-up__up, .la-list-chevrons-down-up .la-list-chevrons-down-up__row-1, .la-list-chevrons-down-up .la-list-chevrons-down-up__row-3 { animation: none !important; } }
`

export function ListChevronsDownUpIcon({ size = 24, animate, className, ...props }: ListChevronsDownUpIconProps) {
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
      className={`la-list-chevrons-down-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-chevrons-down-up__row-1" d="M3 5h8" />
      <path d="M3 12h8" />
      <path className="la-list-chevrons-down-up__row-3" d="M3 19h8" />
      <path className="la-list-chevrons-down-up__down" d="m15 5 3 3 3-3" />
      <path className="la-list-chevrons-down-up__up" d="m15 19 3-3 3 3" />
    </svg>
  )
}

export default ListChevronsDownUpIcon
