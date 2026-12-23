import type { SVGProps } from 'react'

export interface FileChartColumnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bar chart race: a big number runs through the chart from left to right, each bar shooting up as the last one falls away,
// until they stop on today's values.
// The bars are dashed stand-ins (dash length = value) swapped in while it plays, so their caps stay round.
const css = `
.la-file-chart-column__fx-bar-1, .la-file-chart-column__fx-bar-2, .la-file-chart-column__fx-bar-3 { opacity: 0; }
.la-file-chart-column:hover .la-file-chart-column__real, .la-file-chart-column.la-on .la-file-chart-column__real { animation: la-file-chart-column-off 1.1s both; }
.la-file-chart-column:hover .la-file-chart-column__fx-bar-1, .la-file-chart-column.la-on .la-file-chart-column__fx-bar-1 { animation: la-file-chart-column-bar-1 1.1s both, la-file-chart-column-on 1.1s both; }
.la-file-chart-column:hover .la-file-chart-column__fx-bar-2, .la-file-chart-column.la-on .la-file-chart-column__fx-bar-2 { animation: la-file-chart-column-bar-2 1.1s both, la-file-chart-column-on 1.1s both; }
.la-file-chart-column:hover .la-file-chart-column__fx-bar-3, .la-file-chart-column.la-on .la-file-chart-column__fx-bar-3 { animation: la-file-chart-column-bar-3 1.1s both, la-file-chart-column-on 1.1s both; }
@keyframes la-file-chart-column-bar-1 {
  0% { stroke-dasharray: 0.1250 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 28% { stroke-dasharray: 1.0000 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  50% { stroke-dasharray: 0.3750 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 100% { stroke-dasharray: 0.1250 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-column-bar-2 {
  0% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 26% { stroke-dasharray: 0.1429 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 52% { stroke-dasharray: 1.0000 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  72% { stroke-dasharray: 0.2857 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-column-bar-3 {
  0% { stroke-dasharray: 0.4615 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22%, 46% { stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  68%, 74% { stroke-dasharray: 1.0000 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { stroke-dasharray: 0.4615 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-column-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-file-chart-column-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-column .la-file-chart-column__real, .la-file-chart-column .la-file-chart-column__fx-bar-1, .la-file-chart-column .la-file-chart-column__fx-bar-2, .la-file-chart-column .la-file-chart-column__fx-bar-3 { animation: none !important; } }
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
      <path className="la-file-chart-column__fx-bar-1" pathLength={1} d="M8 18V10" />
      <path className="la-file-chart-column__fx-bar-2" pathLength={1} d="M12 18V11" />
      <path className="la-file-chart-column__fx-bar-3" pathLength={1} d="M16 18V11.5" />
    </svg>
  )
}

export default FileChartColumnIcon
