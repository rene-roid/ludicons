import type { SVGProps } from 'react'

export interface ChartNoAxesColumnIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// growth: the trend goes flat (the short bar rises and the tall one sinks until all three are level), holds, then breaks out upward: the tall end crouches and shoots up while the short end drops back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-no-axes-column-increasing__fx-bar-1, .la-chart-no-axes-column-increasing__fx-bar-2, .la-chart-no-axes-column-increasing__fx-bar-3 { opacity: 0; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__real, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__real { animation: la-chart-no-axes-column-increasing-off 0.95s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-bar-1, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-bar-1 { animation: la-chart-no-axes-column-increasing-bar-1 0.95s both, la-chart-no-axes-column-increasing-on 0.95s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-bar-2, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-bar-2 { animation: la-chart-no-axes-column-increasing-bar-2 0.95s both, la-chart-no-axes-column-increasing-on 0.95s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-bar-3, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-bar-3 { animation: la-chart-no-axes-column-increasing-bar-3 0.95s both, la-chart-no-axes-column-increasing-on 0.95s both; }
@keyframes la-chart-no-axes-column-increasing-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-no-axes-column-increasing-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-no-axes-column-increasing-bar-1 {
  0% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  48% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-increasing-bar-2 {
  0% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-increasing-bar-3 {
  0% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  44% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  50% { stroke-dasharray: 0.5895 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__real, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-bar-1, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-bar-2, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-bar-3 { animation: none !important; } }
`

export function ChartNoAxesColumnIncreasingIcon({ size = 24, animate, className, ...props }: ChartNoAxesColumnIncreasingIconProps) {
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
      className={`la-chart-no-axes-column-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chart-no-axes-column-increasing__real" d="M5 21v-6" />
      <path className="la-chart-no-axes-column-increasing__real" d="M12 21V9" />
      <path className="la-chart-no-axes-column-increasing__real" d="M19 21V3" />
      <path className="la-chart-no-axes-column-increasing__fx-bar-1" pathLength={1} d="M5 21V2" />
      <path className="la-chart-no-axes-column-increasing__fx-bar-2" pathLength={1} d="M12 21V2" />
      <path className="la-chart-no-axes-column-increasing__fx-bar-3" pathLength={1} d="M19 21V2" />
    </svg>
  )
}

export default ChartNoAxesColumnIncreasingIcon
