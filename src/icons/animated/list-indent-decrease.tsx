import type { SVGProps } from 'react'

export interface ListIndentDecreaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shift tab, twice: the middle row goes bold and is found two levels in, the chevron turns into a solid pointer,
// hooks on to it and with two hard tugs pulls it out, one level and then another, back to the margin.
const css = `
.la-list-indent-decrease .la-list-indent-decrease__fx-solid { opacity: 0; }
.la-list-indent-decrease:hover .la-list-indent-decrease__row, .la-list-indent-decrease.la-on .la-list-indent-decrease__row { animation: la-list-indent-decrease-row 1.15s both; }
.la-list-indent-decrease:hover .la-list-indent-decrease__chevron, .la-list-indent-decrease.la-on .la-list-indent-decrease__chevron { animation: la-list-indent-decrease-chevron 1.15s both; }
.la-list-indent-decrease:hover .la-list-indent-decrease__fx-solid, .la-list-indent-decrease.la-on .la-list-indent-decrease__fx-solid { animation: la-list-indent-decrease-show-solid 1.15s both; }
@keyframes la-list-indent-decrease-row {
  0% { stroke-dasharray: 1.05 3; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.609% { stroke-dasharray: 0.32 3; stroke-width: 3.4px; animation-timing-function: linear; }
  34.783% { stroke-dasharray: 0.32 3; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.609% { stroke-dasharray: 0.66 3; stroke-width: 3.4px; animation-timing-function: linear; }
  56.522% { stroke-dasharray: 0.66 3; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.348% { stroke-dasharray: 1.05 3; stroke-width: 3.4px; animation-timing-function: linear; }
  74.783% { stroke-dasharray: 1.05 3; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.217%, 100% { stroke-dasharray: 1.05 3; stroke-width: 2px; }
}
@keyframes la-list-indent-decrease-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.609% { transform: translateX(6.6px); animation-timing-function: linear; }
  29.565% { transform: translateX(7.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.783% { transform: translateX(6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.609% { transform: translateX(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.304% { transform: translateX(3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.522% { transform: translateX(3.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.348% { transform: translateX(-.9px); animation-timing-function: linear; }
  73.043% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.217%, 100% { transform: none; }
}
@keyframes la-list-indent-decrease-show-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.217% { opacity: 1; animation-timing-function: steps(1, end); }
  78.261%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-indent-decrease .la-list-indent-decrease__row, .la-list-indent-decrease .la-list-indent-decrease__chevron, .la-list-indent-decrease .la-list-indent-decrease__fx-solid { animation: none !important; } }
`

export function ListIndentDecreaseIcon({ size = 24, animate, className, ...props }: ListIndentDecreaseIconProps) {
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
      className={`la-list-indent-decrease${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 5H11" />
      <path className="la-list-indent-decrease__row" pathLength={1} d="M21 12H11" />
      <path d="M21 19H11" />
      <g className="la-list-indent-decrease__chevron">
        <path d="m7 8-4 4 4 4" />
        <path className="la-list-indent-decrease__fx-solid" fill="currentColor" d="m7 8-4 4 4 4z" />
      </g>
    </svg>
  )
}

export default ListIndentDecreaseIcon
