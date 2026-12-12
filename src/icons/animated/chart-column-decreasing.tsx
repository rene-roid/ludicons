import type { SVGProps } from 'react'

export interface ChartColumnDecreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// decline: the two shorter bars rise to the height of the tallest, so the chart stands level for a beat; then they fall back one after another with gravity, each lifting a hair first, the shortest last and hardest
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-column-decreasing__fx-bar-1, .la-chart-column-decreasing__fx-bar-2, .la-chart-column-decreasing__fx-bar-3 { opacity: 0; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__real, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__real { animation: la-chart-column-decreasing-off 0.9s both; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__fx-bar-1, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__fx-bar-1 { animation: la-chart-column-decreasing-bar-1 0.9s both, la-chart-column-decreasing-on 0.9s both; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__fx-bar-2, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__fx-bar-2 { animation: la-chart-column-decreasing-bar-2 0.9s both, la-chart-column-decreasing-on 0.9s both; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__fx-bar-3, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__fx-bar-3 { animation: la-chart-column-decreasing-bar-3 0.9s both, la-chart-column-decreasing-on 0.9s both; }
@keyframes la-chart-column-decreasing-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-column-decreasing-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-column-decreasing-bar-1 {
  0% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-column-decreasing-bar-2 {
  0% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  28% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; }
  40% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  44% { stroke-dasharray: 0.9692 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.6154 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-column-decreasing-bar-3 {
  0% { stroke-dasharray: 0.2308 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  28% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; }
  58% { stroke-dasharray: 0.9231 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  62% { stroke-dasharray: 0.9692 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { stroke-dasharray: 0.2308 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.2308 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-decreasing .la-chart-column-decreasing__real, .la-chart-column-decreasing .la-chart-column-decreasing__fx-bar-1, .la-chart-column-decreasing .la-chart-column-decreasing__fx-bar-2, .la-chart-column-decreasing .la-chart-column-decreasing__fx-bar-3 { animation: none !important; } }
`

export function ChartColumnDecreasingIcon({ size = 24, animate, className, ...props }: ChartColumnDecreasingIconProps) {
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
      className={`la-chart-column-decreasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-column-decreasing__real" d="M8 17V5" />
      <path className="la-chart-column-decreasing__real" d="M13 17V9" />
      <path className="la-chart-column-decreasing__real" d="M18 17v-3" />
      <path className="la-chart-column-decreasing__fx-bar-1" pathLength={1} d="M8 17V4" />
      <path className="la-chart-column-decreasing__fx-bar-2" pathLength={1} d="M13 17V4" />
      <path className="la-chart-column-decreasing__fx-bar-3" pathLength={1} d="M18 17V4" />
    </svg>
  )
}

export default ChartColumnDecreasingIcon
