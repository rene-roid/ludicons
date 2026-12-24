import type { SVGProps } from 'react'

export interface ListOrderedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of order: the rows draw aside and the 1 and the 2 change places, the 1 going round the 2; that is not right,
// so after a beat they change back, and as each number lands on its own line its row shoots out again.
const css = `
.la-list-ordered:hover .la-list-ordered__one-x, .la-list-ordered.la-on .la-list-ordered__one-x { animation: la-list-ordered-one-x 1.15s both; }
.la-list-ordered:hover .la-list-ordered__one-y, .la-list-ordered.la-on .la-list-ordered__one-y { animation: la-list-ordered-one-y 1.15s both; }
.la-list-ordered:hover .la-list-ordered__two, .la-list-ordered.la-on .la-list-ordered__two { animation: la-list-ordered-two 1.15s both; }
.la-list-ordered:hover .la-list-ordered__row-1, .la-list-ordered.la-on .la-list-ordered__row-1 { animation: la-list-ordered-row-1 1.15s both; }
.la-list-ordered:hover .la-list-ordered__row-2, .la-list-ordered.la-on .la-list-ordered__row-2 { animation: la-list-ordered-row-2 1.15s both; }
.la-list-ordered:hover .la-list-ordered__row-3, .la-list-ordered.la-on .la-list-ordered__row-3 { animation: la-list-ordered-row-3 1.15s both; }
@keyframes la-list-ordered-one-x {
  0%, 9.57% { transform: none; animation-timing-function: ease-out; }
  21.74% { transform: translateX(6px); animation-timing-function: ease-in; }
  33.91%, 45.22% { transform: none; animation-timing-function: ease-out; }
  57.39% { transform: translateX(6px); animation-timing-function: ease-in; }
  69.57%, 100% { transform: none; }
}
@keyframes la-list-ordered-one-y {
  0%, 9.57% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.91%, 45.22% { transform: translateY(11px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.57%, 100% { transform: none; }
}
@keyframes la-list-ordered-two {
  0%, 9.57% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.91%, 45.22% { transform: translateY(-11px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.57%, 100% { transform: none; }
}
@keyframes la-list-ordered-row-1 {
  0%, 0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.52%, 66.96% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.68; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  89.57%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-ordered-row-2 {
  0%, 2.61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.13%, 73.04% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.68; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  95.65%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-ordered-row-3 {
  0%, 0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.52%, 68.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.68; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  91.3%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-ordered .la-list-ordered__one-x, .la-list-ordered .la-list-ordered__one-y, .la-list-ordered .la-list-ordered__two, .la-list-ordered .la-list-ordered__row-1, .la-list-ordered .la-list-ordered__row-2, .la-list-ordered .la-list-ordered__row-3 { animation: none !important; } }
`

export function ListOrderedIcon({ size = 24, animate, className, ...props }: ListOrderedIconProps) {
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
      className={`la-list-ordered${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-ordered__row-1" pathLength={1} d="M11 5h10" />
      <path className="la-list-ordered__row-2" pathLength={1} d="M11 12h10" />
      <path className="la-list-ordered__row-3" pathLength={1} d="M11 19h10" />
      <g className="la-list-ordered__one-x">
        <g className="la-list-ordered__one-y">
          <path d="M4 4h1v5" />
          <path d="M4 9h2" />
        </g>
      </g>
      <path className="la-list-ordered__two" d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" />
    </svg>
  )
}

export default ListOrderedIcon
