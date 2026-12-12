import type { SVGProps } from 'react'

export interface ChartColumnIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// growth: the trend goes flat (the short bar rises and the tall one sinks until all three are level), holds, then breaks out upward: the tall end crouches and shoots up while the short end drops back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-column-increasing__fx-bar-1, .la-chart-column-increasing__fx-bar-2, .la-chart-column-increasing__fx-bar-3 { opacity: 0; }
.la-chart-column-increasing:hover .la-chart-column-increasing__real, .la-chart-column-increasing.la-on .la-chart-column-increasing__real { animation: la-chart-column-increasing-off 0.95s both; }
.la-chart-column-increasing:hover .la-chart-column-increasing__fx-bar-1, .la-chart-column-increasing.la-on .la-chart-column-increasing__fx-bar-1 { animation: la-chart-column-increasing-bar-1 0.95s both, la-chart-column-increasing-on 0.95s both; }
.la-chart-column-increasing:hover .la-chart-column-increasing__fx-bar-2, .la-chart-column-increasing.la-on .la-chart-column-increasing__fx-bar-2 { animation: la-chart-column-increasing-bar-2 0.95s both, la-chart-column-increasing-on 0.95s both; }
.la-chart-column-increasing:hover .la-chart-column-increasing__fx-bar-3, .la-chart-column-increasing.la-on .la-chart-column-increasing__fx-bar-3 { animation: la-chart-column-increasing-bar-3 0.95s both, la-chart-column-increasing-on 0.95s both; }
@keyframes la-chart-column-increasing-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-column-increasing-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-column-increasing-bar-1 {
  0% { stroke-dasharray: 0.2308 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; }
  48% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { stroke-dasharray: 0.2308 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.2308 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-column-increasing-bar-2 {
  0% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-column-increasing-bar-3 {
  0% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; }
  44% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  50% { stroke-dasharray: 0.5538 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-increasing .la-chart-column-increasing__real, .la-chart-column-increasing .la-chart-column-increasing__fx-bar-1, .la-chart-column-increasing .la-chart-column-increasing__fx-bar-2, .la-chart-column-increasing .la-chart-column-increasing__fx-bar-3 { animation: none !important; } }
`

export function ChartColumnIncreasingIcon({ size = 24, animate, className, ...props }: ChartColumnIncreasingIconProps) {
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
      className={`la-chart-column-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-column-increasing__real" d="M8 17v-3" />
      <path className="la-chart-column-increasing__real" d="M13 17V9" />
      <path className="la-chart-column-increasing__real" d="M18 17V5" />
      <path className="la-chart-column-increasing__fx-bar-1" pathLength={1} d="M8 17V4" />
      <path className="la-chart-column-increasing__fx-bar-2" pathLength={1} d="M13 17V4" />
      <path className="la-chart-column-increasing__fx-bar-3" pathLength={1} d="M18 17V4" />
    </svg>
  )
}

export default ChartColumnIncreasingIcon
