import type { SVGProps } from 'react'

export interface ListIndentIncreaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tab, tab: the middle row is picked and goes bold, the chevron turns into a solid pointer, and with two hard
// knocks it shoves the row in, one level and then another; then it lets the row back out.
const css = `
.la-list-indent-increase .la-list-indent-increase__fx-solid { opacity: 0; }
.la-list-indent-increase:hover .la-list-indent-increase__row, .la-list-indent-increase.la-on .la-list-indent-increase__row { animation: la-list-indent-increase-row 1.15s both; }
.la-list-indent-increase:hover .la-list-indent-increase__chevron, .la-list-indent-increase.la-on .la-list-indent-increase__chevron { animation: la-list-indent-increase-chevron 1.15s both; }
.la-list-indent-increase:hover .la-list-indent-increase__fx-solid, .la-list-indent-increase.la-on .la-list-indent-increase__fx-solid { animation: la-list-indent-increase-show-solid 1.15s both; }
@keyframes la-list-indent-increase-row {
  0% { stroke-dasharray: 1.05 3; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.304% { stroke-dasharray: 1.05 3; stroke-width: 3.4px; animation-timing-function: linear; }
  24.348% { stroke-dasharray: 1.05 3; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.174% { stroke-dasharray: 0.66 3; stroke-width: 3.4px; animation-timing-function: linear; }
  45.217% { stroke-dasharray: 0.66 3; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.043% { stroke-dasharray: 0.32 3; stroke-width: 3.4px; animation-timing-function: linear; }
  66.087% { stroke-dasharray: 0.32 3; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.478%, 100% { stroke-dasharray: 1.05 3; stroke-width: 2px; }
}
@keyframes la-list-indent-increase-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.783% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.348% { transform: translateX(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.174% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.13% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.217% { transform: translateX(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.043% { transform: translateX(7px); animation-timing-function: linear; }
  66.087% { transform: translateX(7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.478%, 100% { transform: none; }
}
@keyframes la-list-indent-increase-show-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.217% { opacity: 1; animation-timing-function: steps(1, end); }
  76.522%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-indent-increase .la-list-indent-increase__row, .la-list-indent-increase .la-list-indent-increase__chevron, .la-list-indent-increase .la-list-indent-increase__fx-solid { animation: none !important; } }
`

export function ListIndentIncreaseIcon({ size = 24, animate, className, ...props }: ListIndentIncreaseIconProps) {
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
      className={`la-list-indent-increase${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 5H11" />
      <path className="la-list-indent-increase__row" pathLength={1} d="M21 12H11" />
      <path d="M21 19H11" />
      <g className="la-list-indent-increase__chevron">
        <path d="m3 8 4 4-4 4" />
        <path className="la-list-indent-increase__fx-solid" fill="currentColor" d="m3 8 4 4-4 4z" />
      </g>
    </svg>
  )
}

export default ListIndentIncreaseIcon
