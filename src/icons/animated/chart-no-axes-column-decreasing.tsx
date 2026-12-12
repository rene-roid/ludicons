import type { SVGProps } from 'react'

export interface ChartNoAxesColumnDecreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// decline: the trend goes flat (the short bar rises and the tall one sinks until all three are level), holds, then breaks down: the short end crashes down and the chart jolts under it, while the tall end rises back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-no-axes-column-decreasing__fx-bar-1, .la-chart-no-axes-column-decreasing__fx-bar-2, .la-chart-no-axes-column-decreasing__fx-bar-3 { opacity: 0; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__real, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__real { animation: la-chart-no-axes-column-decreasing-off 0.95s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__fx-bar-1, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__fx-bar-1 { animation: la-chart-no-axes-column-decreasing-bar-1 0.95s both, la-chart-no-axes-column-decreasing-on 0.95s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__fx-bar-2, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__fx-bar-2 { animation: la-chart-no-axes-column-decreasing-bar-2 0.95s both, la-chart-no-axes-column-decreasing-on 0.95s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__fx-bar-3, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__fx-bar-3 { animation: la-chart-no-axes-column-decreasing-bar-3 0.95s both, la-chart-no-axes-column-decreasing-on 0.95s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__chart, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__chart { animation: la-chart-no-axes-column-decreasing-jolt 0.95s both; }
@keyframes la-chart-no-axes-column-decreasing-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-no-axes-column-decreasing-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-no-axes-column-decreasing-bar-1 {
  0% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  44% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-decreasing-bar-2 {
  0% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-decreasing-bar-3 {
  0% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  46% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  52% { stroke-dasharray: 0.6684 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-decreasing-jolt {
  0%, 63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translateY(0.7px); animation-timing-function: ease-in-out; }
  81%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__real, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-bar-1, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-bar-2, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-bar-3, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__chart { animation: none !important; } }
`

export function ChartNoAxesColumnDecreasingIcon({ size = 24, animate, className, ...props }: ChartNoAxesColumnDecreasingIconProps) {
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
      className={`la-chart-no-axes-column-decreasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chart-no-axes-column-decreasing__chart">
        <path className="la-chart-no-axes-column-decreasing__real" d="M5 21V3" />
        <path className="la-chart-no-axes-column-decreasing__real" d="M12 21V9" />
        <path className="la-chart-no-axes-column-decreasing__real" d="M19 21v-6" />
        <path className="la-chart-no-axes-column-decreasing__fx-bar-1" pathLength={1} d="M5 21V2" />
        <path className="la-chart-no-axes-column-decreasing__fx-bar-2" pathLength={1} d="M12 21V2" />
        <path className="la-chart-no-axes-column-decreasing__fx-bar-3" pathLength={1} d="M19 21V2" />
      </g>
    </svg>
  )
}

export default ChartNoAxesColumnDecreasingIcon
