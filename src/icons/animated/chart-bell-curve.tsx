import { type SVGProps, useId } from 'react'

export interface ChartBellCurveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The area under the curve is counted up: it fills in from left to right until the whole bell is solid, holds, and
// clears away in the same direction.
const css = `
.la-chart-bell-curve .la-chart-bell-curve__fx-area { opacity: 0; }
.la-chart-bell-curve:hover .la-chart-bell-curve__sweep, .la-chart-bell-curve.la-on .la-chart-bell-curve__sweep { animation: la-chart-bell-curve-sweep 1.05s both; }
.la-chart-bell-curve:hover .la-chart-bell-curve__fx-area, .la-chart-bell-curve.la-on .la-chart-bell-curve__fx-area { animation: la-chart-bell-curve-fx-area 1.05s both; }
@keyframes la-chart-bell-curve-sweep {
  0% { transform: translateX(-14px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.81%, 56.19% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.19% { transform: translateX(14px); animation-timing-function: steps(1, end); }
  97.14%, 100% { transform: none; }
}
@keyframes la-chart-bell-curve-fx-area {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bell-curve .la-chart-bell-curve__sweep, .la-chart-bell-curve .la-chart-bell-curve__fx-area { animation: none !important; } }
`

export function ChartBellCurveIcon({ size = 24, animate, className, ...props }: ChartBellCurveIconProps) {
  const id = `la-chart-bell-curve-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-chart-bell-curve${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sweep`}>
          <path className="la-chart-bell-curve__sweep" d="M6 4h14v13H6z" />
        </clipPath>
      </defs>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M7 16c3.5 0 2.5-10 6-10s2.5 10 6 10" />
      <g clipPath={`url(#${id}-sweep)`}>
        <path className="la-chart-bell-curve__fx-area" fill="currentColor" stroke="none" d="M7 16c3.5 0 2.5-10 6-10s2.5 10 6 10z" />
      </g>
    </svg>
  )
}

export default ChartBellCurveIcon
