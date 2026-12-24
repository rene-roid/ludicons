import { type SVGProps } from 'react'

export interface WindIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A gust: each stream of air blows away into its curl and the next one comes in right behind it, the middle one
// first.
const css = `
.la-wind:hover .la-wind__mid, .la-wind.la-on .la-wind__mid { animation: la-wind-mid 1s both; }
.la-wind:hover .la-wind__top, .la-wind.la-on .la-wind__top { animation: la-wind-top 1s both; }
.la-wind:hover .la-wind__low, .la-wind.la-on .la-wind__low { animation: la-wind-low 1s both; }
@keyframes la-wind-mid {
  0% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  78%, 100% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 1.47; }
}
@keyframes la-wind-top {
  0%, 9% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  86%, 100% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 1.47; }
}
@keyframes la-wind-low {
  0%, 18% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  94%, 100% { stroke-dasharray: 1.05 .42; stroke-dashoffset: 1.47; }
}
@media (prefers-reduced-motion: reduce) { .la-wind .la-wind__mid, .la-wind .la-wind__top, .la-wind .la-wind__low { animation: none !important; } }
`

export function WindIcon({ size = 24, animate, className, ...props }: WindIconProps) {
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
      className={`la-wind${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wind__top" pathLength={1} d="M9.8 4.4A2 2 0 1 1 11 8H2" />
      <path className="la-wind__mid" pathLength={1} d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
      <path className="la-wind__low" pathLength={1} d="M12.8 19.6A2 2 0 1 0 14 16H2" />
    </svg>
  )
}

export default WindIcon
