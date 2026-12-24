import { type SVGProps, useId } from 'react'

export interface FileChartLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plotted: a solid data point swells at the end of the line and runs back down it, swallowing it, then races forward
// again through the dip and up to the high, plotting the line behind it while the area under it fills in solid; then
// the ink sinks away and the point goes back into the tip. Point, line and area are keyed at the same corners, so the
// line always ends inside the point.
const css = `
.la-file-chart-line .la-file-chart-line__fx-run, .la-file-chart-line .la-file-chart-line__fx-area, .la-file-chart-line .la-file-chart-line__fx-reveal { opacity: 0; }
.la-file-chart-line .la-file-chart-line__fx-run-size { transform-box: view-box; transform-origin: 16px 13px; }
.la-file-chart-line:hover .la-file-chart-line__line, .la-file-chart-line.la-on .la-file-chart-line__line { animation: la-file-chart-line-line 1.2s both; }
.la-file-chart-line:hover .la-file-chart-line__move, .la-file-chart-line.la-on .la-file-chart-line__move { animation: la-file-chart-line-move 1.2s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-run, .la-file-chart-line.la-on .la-file-chart-line__fx-run { animation: la-file-chart-line-show-run 1.2s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-run-size, .la-file-chart-line.la-on .la-file-chart-line__fx-run-size { animation: la-file-chart-line-show-run-size 1.2s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-area, .la-file-chart-line.la-on .la-file-chart-line__fx-area { animation: la-file-chart-line-show-area 1.2s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-reveal, .la-file-chart-line.la-on .la-file-chart-line__fx-reveal { animation: la-file-chart-line-show-reveal 1.2s both; }
@keyframes la-file-chart-line-line {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  10.83% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.75% { stroke-dasharray: 0.6125 2; stroke-dashoffset: -0.4375; animation-timing-function: linear; }
  23.33% { stroke-dasharray: 0.3625 2; stroke-dashoffset: -0.6875; animation-timing-function: linear; }
  29.17% { stroke-dasharray: 0.049 2; stroke-dashoffset: -1.001; animation-timing-function: linear; }
  35.83% { stroke-dasharray: 0.049 2; stroke-dashoffset: -1.001; animation-timing-function: linear; }
  45% { stroke-dasharray: 0.3625 2; stroke-dashoffset: -0.6875; animation-timing-function: linear; }
  52.08% { stroke-dasharray: 0.6125 2; stroke-dashoffset: -0.4375; animation-timing-function: linear; }
  64.17% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-line-move {
  0% { transform: none; animation-timing-function: linear; }
  10.83% { transform: none; animation-timing-function: linear; }
  18.75% { transform: translate(-3.5px, 3.5px); animation-timing-function: linear; }
  23.33% { transform: translate(-5.5px, 1.5px); animation-timing-function: linear; }
  29.17% { transform: translate(-8px, 4px); animation-timing-function: linear; }
  35.83% { transform: translate(-8px, 4px); animation-timing-function: linear; }
  45% { transform: translate(-5.5px, 1.5px); animation-timing-function: linear; }
  52.08% { transform: translate(-3.5px, 3.5px); animation-timing-function: linear; }
  64.17% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-file-chart-line-show-run {
  0% { opacity: 1; }
  93.33% { opacity: 1; animation-timing-function: steps(1, end); }
  93.42%, 100% { opacity: 0; }
}
@keyframes la-file-chart-line-show-run-size {
  0% { transform: scale(.38); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83%, 80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: scale(.38); }
}
@keyframes la-file-chart-line-show-area {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-file-chart-line-show-reveal {
  0%, 35.83% { transform: translate(-10px, 0); animation-timing-function: linear; }
  64.17%, 76.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: translate(0, 10px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-line .la-file-chart-line__line, .la-file-chart-line .la-file-chart-line__move, .la-file-chart-line .la-file-chart-line__fx-run, .la-file-chart-line .la-file-chart-line__fx-run-size, .la-file-chart-line .la-file-chart-line__fx-area, .la-file-chart-line .la-file-chart-line__fx-reveal { animation: none !important; } }
`

export function FileChartLineIcon({ size = 24, animate, className, ...props }: FileChartLineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <clipPath id={`la-file-chart-line-under-${uid}`}><path className="la-file-chart-line__fx-reveal" d="M6 12h10v11H6z" /></clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#la-file-chart-line-under-${uid})`}><path className="la-file-chart-line__fx-area" fill="currentColor" d="M8 17l2.5-2.5 2 2L16 13v8H8z" /></g>
      <path className="la-file-chart-line__line" pathLength={1} d="m16 13-3.5 3.5-2-2L8 17" />
      <g className="la-file-chart-line__move"><g className="la-file-chart-line__fx-run">
        <circle className="la-file-chart-line__fx-run-size" cx="16" cy="13" r="2.6" fill="currentColor" stroke="none" />
      </g></g>
    </svg>
  )
}

export default FileChartLineIcon
