import type { SVGProps } from 'react'

export interface ChartNoAxesGanttIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time scrolls on: the whole schedule runs left past the edge of the plan, lane after lane, and each task comes round again from
// the right and glides to a stop on its dates.
// Each lane is a stand-in track whose dash is the task, so a bar shortens as it leaves and grows as it comes in, never sliced.
const css = `
.la-chart-no-axes-gantt .la-chart-no-axes-gantt__fx-a, .la-chart-no-axes-gantt .la-chart-no-axes-gantt__fx-b, .la-chart-no-axes-gantt .la-chart-no-axes-gantt__fx-c { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-chart-no-axes-gantt:hover .la-chart-no-axes-gantt__real, .la-chart-no-axes-gantt.la-on .la-chart-no-axes-gantt__real { animation: la-chart-no-axes-gantt-off 1.1s both; }
.la-chart-no-axes-gantt:hover .la-chart-no-axes-gantt__fx-a, .la-chart-no-axes-gantt.la-on .la-chart-no-axes-gantt__fx-a { animation: la-chart-no-axes-gantt-scroll-a 1.1s both, la-chart-no-axes-gantt-on 1.1s both; }
.la-chart-no-axes-gantt:hover .la-chart-no-axes-gantt__fx-b, .la-chart-no-axes-gantt.la-on .la-chart-no-axes-gantt__fx-b { animation: la-chart-no-axes-gantt-scroll-b 1.1s both, la-chart-no-axes-gantt-on 1.1s both; }
.la-chart-no-axes-gantt:hover .la-chart-no-axes-gantt__fx-c, .la-chart-no-axes-gantt.la-on .la-chart-no-axes-gantt__fx-c { animation: la-chart-no-axes-gantt-scroll-c 1.1s both, la-chart-no-axes-gantt-on 1.1s both; }
@keyframes la-chart-no-axes-gantt-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.5% { opacity: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 1; }
}
@keyframes la-chart-no-axes-gantt-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.5% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-chart-no-axes-gantt-scroll-a {
  0% { stroke-dasharray: 12 11; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88%, 100% { stroke-dasharray: 12 11; stroke-dashoffset: 19; }
}
@keyframes la-chart-no-axes-gantt-scroll-b {
  0%, 5% { stroke-dasharray: 10 13; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  93%, 100% { stroke-dasharray: 10 13; stroke-dashoffset: 21; }
}
@keyframes la-chart-no-axes-gantt-scroll-c {
  0%, 10% { stroke-dasharray: 8 15; stroke-dashoffset: -10; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  98%, 100% { stroke-dasharray: 8 15; stroke-dashoffset: 13; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-gantt .la-chart-no-axes-gantt__real, .la-chart-no-axes-gantt .la-chart-no-axes-gantt__fx-a, .la-chart-no-axes-gantt .la-chart-no-axes-gantt__fx-b, .la-chart-no-axes-gantt .la-chart-no-axes-gantt__fx-c { animation: none !important; } }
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
      <g className="la-chart-no-axes-gantt__real">
      <path d="M6 5h12" />
      <path d="M4 12h10" />
      <path d="M12 19h8" />
      </g>
      <path className="la-chart-no-axes-gantt__fx-a" d="M2 5h20" />
      <path className="la-chart-no-axes-gantt__fx-b" d="M2 12h20" />
      <path className="la-chart-no-axes-gantt__fx-c" d="M2 19h20" />
    </svg>
  )
}

export default ChartNoAxesGanttIcon
