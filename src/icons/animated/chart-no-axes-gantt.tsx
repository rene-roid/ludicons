import { type SVGProps } from 'react'

export interface ChartNoAxesGanttIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The plan runs: the tasks draw in to their first days, then each runs out to its full length as a bold bar, one
// starting as the one before it finishes, and in the same order they slim down again.
const css = `
.la-chart-no-axes-gantt:hover .la-chart-no-axes-gantt__a, .la-chart-no-axes-gantt.la-on .la-chart-no-axes-gantt__a { animation: la-chart-no-axes-gantt-a 0.95s both; }
.la-chart-no-axes-gantt:hover .la-chart-no-axes-gantt__b, .la-chart-no-axes-gantt.la-on .la-chart-no-axes-gantt__b { animation: la-chart-no-axes-gantt-b 0.95s both; }
.la-chart-no-axes-gantt:hover .la-chart-no-axes-gantt__c, .la-chart-no-axes-gantt.la-on .la-chart-no-axes-gantt__c { animation: la-chart-no-axes-gantt-c 0.95s both; }
@keyframes la-chart-no-axes-gantt-a {
  0% { stroke-dasharray: 12.1 99; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 22.63% { stroke-dasharray: 4.6 99; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.05%, 59% { stroke-dasharray: 12.1 99; stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89%, 100% { stroke-dasharray: 12.1 99; stroke-width: 2px; }
}
@keyframes la-chart-no-axes-gantt-b {
  0% { stroke-dasharray: 10.1 99; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 38.95% { stroke-dasharray: 3.8 99; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.79%, 64% { stroke-dasharray: 10.1 99; stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 100% { stroke-dasharray: 10.1 99; stroke-width: 2px; }
}
@keyframes la-chart-no-axes-gantt-c {
  0% { stroke-dasharray: 8.1 99; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 51% { stroke-dasharray: 3 99; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67%, 69.5% { stroke-dasharray: 8.1 99; stroke-width: 3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  99.5%, 100% { stroke-dasharray: 8.1 99; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-gantt .la-chart-no-axes-gantt__a, .la-chart-no-axes-gantt .la-chart-no-axes-gantt__b, .la-chart-no-axes-gantt .la-chart-no-axes-gantt__c { animation: none !important; } }
`

export function ChartNoAxesGanttIcon({ size = 24, animate, className, ...props }: ChartNoAxesGanttIconProps) {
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
      className={`la-chart-no-axes-gantt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chart-no-axes-gantt__a" d="M6 5h12" />
      <path className="la-chart-no-axes-gantt__b" d="M4 12h10" />
      <path className="la-chart-no-axes-gantt__c" d="M12 19h8" />
    </svg>
  )
}

export default ChartNoAxesGanttIcon
