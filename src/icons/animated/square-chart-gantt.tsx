import { useId, type SVGProps } from 'react'

export interface SquareChartGanttIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The plan runs: a "today" line drops in at the end of the schedule, is dragged back to the start, unrolling the task bars
// as it goes, then time runs forward and every bar fills in as the line passes it. The line leaves at the end.
// The bars are clipped at the line, and the clip moves with it on the same keyframes.
const css = `
.la-square-chart-gantt .la-square-chart-gantt__fx-today { opacity: 0; }
.la-square-chart-gantt:hover .la-square-chart-gantt__until, .la-square-chart-gantt.la-on .la-square-chart-gantt__until { animation: la-square-chart-gantt-run 1.2s both; }
.la-square-chart-gantt:hover .la-square-chart-gantt__line, .la-square-chart-gantt.la-on .la-square-chart-gantt__line { animation: la-square-chart-gantt-run 1.2s both; }
.la-square-chart-gantt:hover .la-square-chart-gantt__fx-today, .la-square-chart-gantt.la-on .la-square-chart-gantt__fx-today { animation: la-square-chart-gantt-today 1.2s both; }
@keyframes la-square-chart-gantt-run {
  0%, 7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  34%, 37% { transform: translateX(-11px); animation-timing-function: cubic-bezier(.3, .1, .5, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-square-chart-gantt-today {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: ease-out; }
  12%, 84% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  88% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chart-gantt .la-square-chart-gantt__until, .la-square-chart-gantt .la-square-chart-gantt__line, .la-square-chart-gantt .la-square-chart-gantt__fx-today { animation: none !important; } }
`

export function SquareChartGanttIcon({ size = 24, animate, className, ...props }: SquareChartGanttIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-square-chart-gantt-until-${uid}`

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
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect className="la-square-chart-gantt__until" x="-6" y="3" width="23.5" height="18" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g clipPath={`url(#${clipId})`}>
        <path d="M9 8h7" />
        <path d="M8 12h6" />
        <path d="M11 16h5" />
      </g>
      <g className="la-square-chart-gantt__line">
        <path className="la-square-chart-gantt__fx-today" pathLength={1} d="M17.5 7v10" />
      </g>
    </svg>
  )
}

export default SquareChartGanttIcon
