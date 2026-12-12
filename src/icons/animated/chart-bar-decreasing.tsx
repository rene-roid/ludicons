import type { SVGProps } from 'react'

export interface ChartBarDecreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// decline: the trend goes flat (the short bar grows and the long one shrinks until all three are level), holds, then breaks down: the short bar snaps back toward the axis and the chart jolts under it, while the long one pulls back out
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-bar-decreasing__fx-bar-1, .la-chart-bar-decreasing__fx-bar-2, .la-chart-bar-decreasing__fx-bar-3 { opacity: 0; }
.la-chart-bar-decreasing:hover .la-chart-bar-decreasing__real, .la-chart-bar-decreasing.la-on .la-chart-bar-decreasing__real { animation: la-chart-bar-decreasing-off 0.95s both; }
.la-chart-bar-decreasing:hover .la-chart-bar-decreasing__fx-bar-1, .la-chart-bar-decreasing.la-on .la-chart-bar-decreasing__fx-bar-1 { animation: la-chart-bar-decreasing-bar-1 0.95s both, la-chart-bar-decreasing-on 0.95s both; }
.la-chart-bar-decreasing:hover .la-chart-bar-decreasing__fx-bar-2, .la-chart-bar-decreasing.la-on .la-chart-bar-decreasing__fx-bar-2 { animation: la-chart-bar-decreasing-bar-2 0.95s both, la-chart-bar-decreasing-on 0.95s both; }
.la-chart-bar-decreasing:hover .la-chart-bar-decreasing__fx-bar-3, .la-chart-bar-decreasing.la-on .la-chart-bar-decreasing__fx-bar-3 { animation: la-chart-bar-decreasing-bar-3 0.95s both, la-chart-bar-decreasing-on 0.95s both; }
.la-chart-bar-decreasing:hover .la-chart-bar-decreasing__chart, .la-chart-bar-decreasing.la-on .la-chart-bar-decreasing__chart { animation: la-chart-bar-decreasing-jolt 0.95s both; }
@keyframes la-chart-bar-decreasing-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-bar-decreasing-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-bar-decreasing-bar-1 {
  0% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  44% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-decreasing-bar-2 {
  0% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-decreasing-bar-3 {
  0% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  46% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  52% { stroke-dasharray: 0.6214 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-decreasing-jolt {
  0%, 63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translateX(-0.7px); animation-timing-function: ease-in-out; }
  81%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar-decreasing .la-chart-bar-decreasing__real, .la-chart-bar-decreasing .la-chart-bar-decreasing__fx-bar-1, .la-chart-bar-decreasing .la-chart-bar-decreasing__fx-bar-2, .la-chart-bar-decreasing .la-chart-bar-decreasing__fx-bar-3, .la-chart-bar-decreasing .la-chart-bar-decreasing__chart { animation: none !important; } }
`

export function ChartBarDecreasingIcon({ size = 24, animate, className, ...props }: ChartBarDecreasingIconProps) {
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
      className={`la-chart-bar-decreasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chart-bar-decreasing__chart">
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path className="la-chart-bar-decreasing__real" d="M7 6h12" />
        <path className="la-chart-bar-decreasing__real" d="M7 11h8" />
        <path className="la-chart-bar-decreasing__real" d="M7 16h3" />
        <path className="la-chart-bar-decreasing__fx-bar-1" pathLength={1} d="M7 6H21" />
        <path className="la-chart-bar-decreasing__fx-bar-2" pathLength={1} d="M7 11H21" />
        <path className="la-chart-bar-decreasing__fx-bar-3" pathLength={1} d="M7 16H21" />
      </g>
    </svg>
  )
}

export default ChartBarDecreasingIcon
