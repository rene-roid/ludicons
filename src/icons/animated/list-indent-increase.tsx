import { type SVGProps } from 'react'

export interface ListIndentIncreaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Indent: the chevron moves in a step and pushes the middle row along in front of it, holds it there, and lets it
// come back to the margin.
const css = `
.la-list-indent-increase:hover .la-list-indent-increase__chevron, .la-list-indent-increase.la-on .la-list-indent-increase__chevron { animation: la-list-indent-increase-chevron 0.85s both; }
.la-list-indent-increase:hover .la-list-indent-increase__row, .la-list-indent-increase.la-on .la-list-indent-increase__row { animation: la-list-indent-increase-row 0.85s both; }
@keyframes la-list-indent-increase-chevron {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.59%, 51.76% { transform: translate(4.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.29%, 100% { transform: none; }
}
@keyframes la-list-indent-increase-row {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.59%, 51.76% { stroke-dasharray: .54 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.29%, 100% { stroke-dasharray: 1.05 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-list-indent-increase .la-list-indent-increase__chevron, .la-list-indent-increase .la-list-indent-increase__row { animation: none !important; } }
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
      <path className="la-list-indent-increase__chevron" d="m3 8 4 4-4 4" />
    </svg>
  )
}

export default ListIndentIncreaseIcon
