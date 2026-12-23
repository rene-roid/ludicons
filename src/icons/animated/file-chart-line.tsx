import type { SVGProps } from 'react'

export interface FileChartLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plotted: a solid data point swells at the end of the line and runs back down it, swallowing it, then races forward again
// through the dip and up to the high, plotting the line behind it, and sinks into its tip.
// Point and line are keyed at the same corners, so the line always ends inside the point.
const css = `
.la-file-chart-line__fx-size { transform-box: view-box; transform-origin: 16px 13px; transform: scale(0); }
.la-file-chart-line__fx-run { opacity: 0; }
.la-file-chart-line:hover .la-file-chart-line__line, .la-file-chart-line.la-on .la-file-chart-line__line { animation: la-file-chart-line-line 1.1s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-run, .la-file-chart-line.la-on .la-file-chart-line__fx-run { animation: la-file-chart-line-run 1.1s both, la-file-chart-line-show 1.1s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-size, .la-file-chart-line.la-on .la-file-chart-line__fx-size { animation: la-file-chart-line-size 1.1s both; }
@keyframes la-file-chart-line-line {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  12% { stroke-dasharray: 1.0500 2; stroke-dashoffset: 0.0000; animation-timing-function: linear; }
  20.75% { stroke-dasharray: 0.6125 2; stroke-dashoffset: -0.4375; animation-timing-function: linear; }
  25.75% { stroke-dasharray: 0.3625 2; stroke-dashoffset: -0.6875; animation-timing-function: linear; }
  32% { stroke-dasharray: 0.0500 2; stroke-dashoffset: -1.0000; animation-timing-function: linear; }
  40% { stroke-dasharray: 0.0500 2; stroke-dashoffset: -1.0000; animation-timing-function: linear; }
  49.38% { stroke-dasharray: 0.3625 2; stroke-dashoffset: -0.6875; animation-timing-function: linear; }
  56.87% { stroke-dasharray: 0.6125 2; stroke-dashoffset: -0.4375; animation-timing-function: linear; }
  70% { stroke-dasharray: 1.0500 2; stroke-dashoffset: 0.0000; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-line-run {
  0% { transform: none; }
  12% { transform: none; animation-timing-function: linear; }
  20.75% { transform: translate(-3.5px, 3.5px); animation-timing-function: linear; }
  25.75% { transform: translate(-5.5px, 1.5px); animation-timing-function: linear; }
  32% { transform: translate(-8px, 4px); animation-timing-function: linear; }
  40% { transform: translate(-8px, 4px); animation-timing-function: linear; }
  49.38% { transform: translate(-5.5px, 1.5px); animation-timing-function: linear; }
  56.87% { transform: translate(-3.5px, 3.5px); animation-timing-function: linear; }
  70% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-file-chart-line-show {
  0%, 0% { opacity: 0; }
  0.1%, 94% { opacity: 1; }
  94.1%, 100% { opacity: 0; }
}
@keyframes la-file-chart-line-size {
  0% { transform: scale(.42); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 80% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: scale(.42); }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-line .la-file-chart-line__line, .la-file-chart-line .la-file-chart-line__fx-run, .la-file-chart-line .la-file-chart-line__fx-size { animation: none !important; } }
`

export function FileChartLineIcon({ size = 24, animate, className, ...props }: FileChartLineIconProps) {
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
      className={`la-file-chart-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-chart-line__line" pathLength={1} d="m16 13-3.5 3.5-2-2L8 17" />
      <g className="la-file-chart-line__fx-run">
        <circle className="la-file-chart-line__fx-size" cx="16" cy="13" r="2.3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default FileChartLineIcon
