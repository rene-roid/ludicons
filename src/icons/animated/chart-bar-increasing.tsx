import type { SVGProps } from 'react'

export interface ChartBarIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// growth: the trend goes flat (the short bar grows and the long one shrinks until all three are level), holds, then breaks out: the long bar draws back a little and shoots out while the short one shrinks back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-bar-increasing__fx-bar-1, .la-chart-bar-increasing__fx-bar-2, .la-chart-bar-increasing__fx-bar-3 { opacity: 0; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__real, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__real { animation: la-chart-bar-increasing-off 0.95s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-bar-1, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-bar-1 { animation: la-chart-bar-increasing-bar-1 0.95s both, la-chart-bar-increasing-on 0.95s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-bar-2, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-bar-2 { animation: la-chart-bar-increasing-bar-2 0.95s both, la-chart-bar-increasing-on 0.95s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-bar-3, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-bar-3 { animation: la-chart-bar-increasing-bar-3 0.95s both, la-chart-bar-increasing-on 0.95s both; }
@keyframes la-chart-bar-increasing-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-bar-increasing-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-bar-increasing-bar-1 {
  0% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  48% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-increasing-bar-2 {
  0% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-increasing-bar-3 {
  0% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  44% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  50% { stroke-dasharray: 0.5143 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar-increasing .la-chart-bar-increasing__real, .la-chart-bar-increasing .la-chart-bar-increasing__fx-bar-1, .la-chart-bar-increasing .la-chart-bar-increasing__fx-bar-2, .la-chart-bar-increasing .la-chart-bar-increasing__fx-bar-3 { animation: none !important; } }
`

export function ChartBarIncreasingIcon({ size = 24, animate, className, ...props }: ChartBarIncreasingIconProps) {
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
      className={`la-chart-bar-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-bar-increasing__real" d="M7 6h3" />
      <path className="la-chart-bar-increasing__real" d="M7 11h8" />
      <path className="la-chart-bar-increasing__real" d="M7 16h12" />
      <path className="la-chart-bar-increasing__fx-bar-1" pathLength={1} d="M7 6H21" />
      <path className="la-chart-bar-increasing__fx-bar-2" pathLength={1} d="M7 11H21" />
      <path className="la-chart-bar-increasing__fx-bar-3" pathLength={1} d="M7 16H21" />
    </svg>
  )
}

export default ChartBarIncreasingIcon
