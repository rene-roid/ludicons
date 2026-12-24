import { type SVGProps } from 'react'

export interface SquareChartGanttIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The plan runs: the tasks draw in to their start dates, then each runs out to its full length as a bold bar, one
// starting as the one before it finishes, and in the same order they slim down again.
const css = `
.la-square-chart-gantt:hover .la-square-chart-gantt__a, .la-square-chart-gantt.la-on .la-square-chart-gantt__a { animation: la-square-chart-gantt-a 0.96s both; }
.la-square-chart-gantt:hover .la-square-chart-gantt__b, .la-square-chart-gantt.la-on .la-square-chart-gantt__b { animation: la-square-chart-gantt-b 0.96s both; }
.la-square-chart-gantt:hover .la-square-chart-gantt__c, .la-square-chart-gantt.la-on .la-square-chart-gantt__c { animation: la-square-chart-gantt-c 0.96s both; }
@keyframes la-square-chart-gantt-a {
  0% { stroke-dasharray: 7.1 99; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 22.4% { stroke-dasharray: .1 99; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.63%, 59.38% { stroke-dasharray: 7.1 99; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.54%, 100% { stroke-dasharray: 7.1 99; stroke-width: 2px; }
}
@keyframes la-square-chart-gantt-b {
  0% { stroke-dasharray: 6.1 99; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 38.54% { stroke-dasharray: .1 99; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.21%, 64.58% { stroke-dasharray: 6.1 99; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.75%, 100% { stroke-dasharray: 6.1 99; stroke-width: 2px; }
}
@keyframes la-square-chart-gantt-c {
  0% { stroke-dasharray: 5.1 99; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 51.04% { stroke-dasharray: .1 99; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 69.79% { stroke-dasharray: 5.1 99; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  98.96%, 100% { stroke-dasharray: 5.1 99; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chart-gantt .la-square-chart-gantt__a, .la-square-chart-gantt .la-square-chart-gantt__b, .la-square-chart-gantt .la-square-chart-gantt__c { animation: none !important; } }
`

export function SquareChartGanttIcon({ size = 24, animate, className, ...props }: SquareChartGanttIconProps) {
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
      className={`la-square-chart-gantt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-chart-gantt__a" d="M9 8h7" />
      <path className="la-square-chart-gantt__b" d="M8 12h6" />
      <path className="la-square-chart-gantt__c" d="M11 16h5" />
    </svg>
  )
}

export default SquareChartGanttIcon
