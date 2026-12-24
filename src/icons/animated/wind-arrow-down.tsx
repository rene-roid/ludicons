import { type SVGProps } from 'react'

export interface WindArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The wind drops: the arrow draws back and comes down as a gust runs through both streams, and it glides back.
const css = `
.la-wind-arrow-down:hover .la-wind-arrow-down__arrow, .la-wind-arrow-down.la-on .la-wind-arrow-down__arrow { animation: la-wind-arrow-down-arrow 1s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__mid, .la-wind-arrow-down.la-on .la-wind-arrow-down__mid { animation: la-wind-arrow-down-mid 1s both; }
.la-wind-arrow-down:hover .la-wind-arrow-down__low, .la-wind-arrow-down.la-on .la-wind-arrow-down__low { animation: la-wind-arrow-down-low 1s both; }
@keyframes la-wind-arrow-down-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43%, 50% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-wind-arrow-down-mid {
  0%, 12% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  86%, 100% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 1.47; }
}
@keyframes la-wind-arrow-down-low {
  0%, 21% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96%, 100% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 1.47; }
}
@media (prefers-reduced-motion: reduce) { .la-wind-arrow-down .la-wind-arrow-down__arrow, .la-wind-arrow-down .la-wind-arrow-down__mid, .la-wind-arrow-down .la-wind-arrow-down__low { animation: none !important; } }
`

export function WindArrowDownIcon({ size = 24, animate, className, ...props }: WindArrowDownIconProps) {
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
      className={`la-wind-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-wind-arrow-down__arrow">
        <path d="M11 3v6" />
        <path d="m8 6 3 3 3-3" />
      </g>
      <path className="la-wind-arrow-down__mid" pathLength={1} d="M17.5 9a2.5 2.5 0 1 1 2 4H2" />
      <path className="la-wind-arrow-down__low" pathLength={1} d="M12.8 20.6A2 2 0 1 0 14 17H2" />
    </svg>
  )
}

export default WindArrowDownIcon
