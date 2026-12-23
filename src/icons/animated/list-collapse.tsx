import type { SVGProps } from 'react'

export interface ListCollapseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Folded and unfolded: the rows roll up from the bottom until one line is left beside the closed chevrons; then the
// chevrons swing down to open and the rows drop out again one after the other, before the chevrons swing back. The rows
// skip the stretches where two of them would double up.
const css = `
.la-list-collapse .la-list-collapse__chevron-1, .la-list-collapse .la-list-collapse__chevron-2 { transform-box: fill-box; transform-origin: center; }
.la-list-collapse:hover .la-list-collapse__row-2, .la-list-collapse.la-on .la-list-collapse__row-2 { animation: la-list-collapse-drop-1 1.1s linear both; }
.la-list-collapse:hover .la-list-collapse__row-3, .la-list-collapse.la-on .la-list-collapse__row-3 { animation: la-list-collapse-drop-2 1.1s linear both; }
.la-list-collapse:hover .la-list-collapse__chevron-1, .la-list-collapse.la-on .la-list-collapse__chevron-1 { animation: la-list-collapse-swing 1.1s linear both; }
.la-list-collapse:hover .la-list-collapse__chevron-2, .la-list-collapse.la-on .la-list-collapse__chevron-2 { animation: la-list-collapse-swing 1.1s linear .05s both; }
@keyframes la-list-collapse-drop-1 {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: translateY(-3px); animation-timing-function: steps(1, end); }
  25.1%, 40% { transform: translateY(-7px); animation-timing-function: steps(1, end); }
  40.1% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-list-collapse-drop-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { transform: translateY(-3px); animation-timing-function: steps(1, end); }
  13.1%, 14% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: translateY(-10px); animation-timing-function: steps(1, end); }
  25.1%, 40% { transform: translateY(-14px); animation-timing-function: steps(1, end); }
  40.1% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  52% { transform: translateY(-7px); animation-timing-function: steps(1, end); }
  52.1% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-list-collapse-swing {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 68% { transform: translate(-.3px, 1.5px) rotate(90deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-collapse .la-list-collapse__row-2, .la-list-collapse .la-list-collapse__row-3, .la-list-collapse .la-list-collapse__chevron-1, .la-list-collapse .la-list-collapse__chevron-2 { animation: none !important; } }
`

export function ListCollapseIcon({ size = 24, animate, className, ...props }: ListCollapseIconProps) {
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
      className={`la-list-collapse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 5h11" />
      <path className="la-list-collapse__row-2" d="M10 12h11" />
      <path className="la-list-collapse__row-3" d="M10 19h11" />
      <path className="la-list-collapse__chevron-1" d="m3 10 3-3-3-3" />
      <path className="la-list-collapse__chevron-2" d="m3 20 3-3-3-3" />
    </svg>
  )
}

export default ListCollapseIcon
