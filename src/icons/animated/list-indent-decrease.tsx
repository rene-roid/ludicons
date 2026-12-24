import { type SVGProps } from 'react'

export interface ListIndentDecreaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Outdent: the middle row is found a step in, the chevron takes hold of it and pulls it back out to the margin.
const css = `
.la-list-indent-decrease:hover .la-list-indent-decrease__chevron, .la-list-indent-decrease.la-on .la-list-indent-decrease__chevron { animation: la-list-indent-decrease-chevron 0.85s both; }
.la-list-indent-decrease:hover .la-list-indent-decrease__row, .la-list-indent-decrease.la-on .la-list-indent-decrease__row { animation: la-list-indent-decrease-row 0.85s both; }
@keyframes la-list-indent-decrease-chevron {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.29%, 47.06% { transform: translate(4.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.06%, 100% { transform: none; }
}
@keyframes la-list-indent-decrease-row {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.29%, 47.06% { stroke-dasharray: .54 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.06%, 100% { stroke-dasharray: 1.05 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-list-indent-decrease .la-list-indent-decrease__chevron, .la-list-indent-decrease .la-list-indent-decrease__row { animation: none !important; } }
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
      <path className="la-list-indent-decrease__chevron" d="m7 8-4 4 4 4" />
    </svg>
  )
}

export default ListIndentDecreaseIcon
