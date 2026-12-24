import type { SVGProps } from 'react'

export interface ListEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put at the end of the queue: the last row makes way, and a fat new one slides in down the arrow, round the bend
// and out of its point, slots in at the end of the list with a bump and settles down as an ordinary row.
const css = `
.la-list-end .la-list-end__fx-new { opacity: 0; }
.la-list-end:hover .la-list-end__fx-new, .la-list-end.la-on .la-list-end__fx-new { animation: la-list-end-slide 1.2s both; }
.la-list-end:hover .la-list-end__last, .la-list-end.la-on .la-list-end__last { animation: la-list-end-last 1.2s both; }
.la-list-end:hover .la-list-end__list, .la-list-end.la-on .la-list-end__list { animation: la-list-end-bump 1.2s both; }
@keyframes la-list-end-slide {
  0% { opacity: 0; stroke-dasharray: 0.1 60; stroke-dashoffset: 0; stroke-width: 4.6px; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; stroke-dasharray: 0.1 60; stroke-dashoffset: 0; stroke-width: 4.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { opacity: 1; stroke-dasharray: 6 60; stroke-dashoffset: 0; stroke-width: 4.6px; animation-timing-function: linear; }
  27.5% { opacity: 1; stroke-dasharray: 6 60; stroke-dashoffset: 0; stroke-width: 4.6px; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  58.33% { opacity: 1; stroke-dasharray: 6 60; stroke-dashoffset: -26.14; stroke-width: 4.6px; animation-timing-function: linear; }
  75% { opacity: 1; stroke-dasharray: 6 60; stroke-dashoffset: -26.14; stroke-width: 4.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67% { opacity: 1; stroke-dasharray: 6 60; stroke-dashoffset: -26.14; stroke-width: 2px; animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; stroke-dasharray: 6 60; stroke-dashoffset: -26.14; stroke-width: 2px; }
}
@keyframes la-list-end-last {
  0% { opacity: 1; d: path("M9 19H3"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { opacity: 1; d: path("M3.1 19H3"); animation-timing-function: steps(1, end); }
  14.25% { opacity: 0; d: path("M3.1 19H3"); animation-timing-function: steps(1, end); }
  91.67% { opacity: 1; d: path("M9 19H3"); animation-timing-function: linear; }
  100% { opacity: 1; d: path("M9 19H3"); }
}
@keyframes la-list-end-bump {
  0% { transform: none; animation-timing-function: linear; }
  57.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.5% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-end .la-list-end__fx-new, .la-list-end .la-list-end__last, .la-list-end .la-list-end__list { animation: none !important; } }
`

export function ListEndIcon({ size = 24, animate, className, ...props }: ListEndIconProps) {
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
      className={`la-list-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-list-end__list">
        <path d="M16 5H3" />
        <path d="M16 12H3" />
        <path className="la-list-end__last" d="M9 19H3" />
      </g>
      <path d="m16 16-3 3 3 3" />
      <path d="M21 5v12a2 2 0 0 1-2 2h-6" />
      <path className="la-list-end__fx-new" d="M21 4v13a2 2 0 0 1-2 2H3" />
    </svg>
  )
}

export default ListEndIcon
