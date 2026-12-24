import { type SVGProps } from 'react'

export interface FileChartColumnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bar chart race: the bars fatten up and a big number runs through the chart from left to right, each bar shooting up
// as the last one falls away; then they slim down on today's values. The bars are dashed stand-ins (dash length =
// value) swapped in while it plays, so their caps stay round.
const css = `
.la-file-chart-column .la-file-chart-column__fx-show { opacity: 0; }
.la-file-chart-column:hover .la-file-chart-column__real, .la-file-chart-column.la-on .la-file-chart-column__real { animation: la-file-chart-column-real 1.15s both; }
.la-file-chart-column:hover .la-file-chart-column__fx-show, .la-file-chart-column.la-on .la-file-chart-column__fx-show { animation: la-file-chart-column-show-show 1.15s both; }
.la-file-chart-column:hover .la-file-chart-column__fx-show-bar-1, .la-file-chart-column.la-on .la-file-chart-column__fx-show-bar-1 { animation: la-file-chart-column-show-show-bar-1 1.15s both; }
.la-file-chart-column:hover .la-file-chart-column__fx-show-bar-2, .la-file-chart-column.la-on .la-file-chart-column__fx-show-bar-2 { animation: la-file-chart-column-show-show-bar-2 1.15s both; }
.la-file-chart-column:hover .la-file-chart-column__fx-show-bar-3, .la-file-chart-column.la-on .la-file-chart-column__fx-show-bar-3 { animation: la-file-chart-column-show-show-bar-3 1.15s both; }
@keyframes la-file-chart-column-real {
  0% { opacity: 0; }
  99.91% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-chart-column-show-show {
  0% { opacity: 1; }
  99.91% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-chart-column-show-show-bar-1 {
  0% { stroke-dasharray: 1 30; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.26%, 25.22% { stroke-dasharray: 10.6 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.22% { stroke-dasharray: 4 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.83% { stroke-dasharray: 1.4 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { stroke-dasharray: 1 30; stroke-width: 2px; }
}
@keyframes la-file-chart-column-show-show-bar-2 {
  0% { stroke-dasharray: 6 30; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.26%, 24.35% { stroke-dasharray: 1.4 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.74%, 48.7% { stroke-dasharray: 6.6 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.7% { stroke-dasharray: 3 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.43%, 100% { stroke-dasharray: 6 30; stroke-width: 2px; }
}
@keyframes la-file-chart-column-show-show-bar-3 {
  0% { stroke-dasharray: 3 30; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.26%, 41.74% { stroke-dasharray: 0.01 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35%, 73.91% { stroke-dasharray: 6.6 30; stroke-width: 3.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17%, 100% { stroke-dasharray: 3 30; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-column .la-file-chart-column__real, .la-file-chart-column .la-file-chart-column__fx-show, .la-file-chart-column .la-file-chart-column__fx-show-bar-1, .la-file-chart-column .la-file-chart-column__fx-show-bar-2, .la-file-chart-column .la-file-chart-column__fx-show-bar-3 { animation: none !important; } }
`

export function FileChartColumnIcon({ size = 24, animate, className, ...props }: FileChartColumnIconProps) {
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
      className={`la-file-chart-column${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-chart-column__real" d="M8 18v-1" />
      <path className="la-file-chart-column__real" d="M12 18v-6" />
      <path className="la-file-chart-column__real" d="M16 18v-3" />
      <g className="la-file-chart-column__fx-show">
        <path className="la-file-chart-column__fx-show-bar-1" d="M7.9 18V7" />
        <path className="la-file-chart-column__fx-show-bar-2" d="M12 18V11" />
        <path className="la-file-chart-column__fx-show-bar-3" d="M16.1 18V11" />
      </g>
    </svg>
  )
}

export default FileChartColumnIcon
