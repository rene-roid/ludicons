import type { SVGProps } from 'react'

export interface MonitorActivityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live: a bright point runs along the pulse line from left to right, wiping the old trace just ahead of it and
// drawing the new one behind it, twice.
const css = `
.la-monitor-activity .la-monitor-activity__fx-point { opacity: 0; }
.la-monitor-activity:hover .la-monitor-activity__trace, .la-monitor-activity.la-on .la-monitor-activity__trace { animation: la-monitor-activity-sweep 1s both; }
.la-monitor-activity:hover .la-monitor-activity__fx-point, .la-monitor-activity.la-on .la-monitor-activity__fx-point { animation: la-monitor-activity-run 1s both; }
@keyframes la-monitor-activity-sweep {
  0% { stroke-dasharray: 1.05 .3; stroke-dashoffset: 0; animation-timing-function: linear; }
  6% { stroke-dasharray: 1.05 .3; stroke-dashoffset: .176; animation-timing-function: linear; }
  85%, 100% { stroke-dasharray: 1.05 .3; stroke-dashoffset: 2.7; }
}
@keyframes la-monitor-activity-run {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 1.34; stroke-dashoffset: 0; animation-timing-function: linear; }
  6% { opacity: 1; stroke-width: 5px; stroke-dasharray: .01 1.34; stroke-dashoffset: .176; animation-timing-function: linear; }
  85% { opacity: 1; stroke-width: 5px; stroke-dasharray: .01 1.34; stroke-dashoffset: 2.7; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.9% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 1.34; stroke-dashoffset: 2.7; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 2px; stroke-dasharray: .01 1.34; stroke-dashoffset: 2.7; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-activity .la-monitor-activity__trace, .la-monitor-activity .la-monitor-activity__fx-point { animation: none !important; } }
`

export function MonitorActivityIcon({ size = 24, animate, className, ...props }: MonitorActivityIconProps) {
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
      className={`la-monitor-activity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-monitor-activity__trace" pathLength={1} d="M18 10h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H6" />
      <path className="la-monitor-activity__fx-point" pathLength={1} d="M18 10h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H6" />
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorActivityIcon
