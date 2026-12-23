import type { SVGProps } from 'react'

export interface FileChartLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The price slips, then rallies: the line's last leg sags about its low point as the page is tipped back, then rips up to a
// new high when the page is slapped down, and eases to its value.
// The line is swapped for two stand-ins split at the low point (12.5,16.5), so only the last leg turns.
const css = `
.la-file-chart-line__fx-leg { transform-box: view-box; transform-origin: 12.5px 16.5px; }
.la-file-chart-line__fx-rest, .la-file-chart-line__fx-leg { opacity: 0; }
.la-file-chart-line__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-chart-line:hover .la-file-chart-line__page, .la-file-chart-line.la-on .la-file-chart-line__page { animation: la-file-chart-line-handle 1s both; }
.la-file-chart-line:hover .la-file-chart-line__real, .la-file-chart-line.la-on .la-file-chart-line__real { animation: la-file-chart-line-off 1s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-rest, .la-file-chart-line.la-on .la-file-chart-line__fx-rest { animation: la-file-chart-line-on 1s both; }
.la-file-chart-line:hover .la-file-chart-line__fx-leg, .la-file-chart-line.la-on .la-file-chart-line__fx-leg { animation: la-file-chart-line-swing 1s both, la-file-chart-line-reach 1s both, la-file-chart-line-on 1s both; }
@keyframes la-file-chart-line-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-chart-line-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: rotate(62deg); animation-timing-function: ease-in-out; }
  36% { transform: rotate(68deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 68% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-file-chart-line-reach {
  0%, 36% { stroke-dasharray: .7071 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 68% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { stroke-dasharray: .7071 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-line-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-file-chart-line-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-line .la-file-chart-line__page, .la-file-chart-line .la-file-chart-line__real, .la-file-chart-line .la-file-chart-line__fx-rest, .la-file-chart-line .la-file-chart-line__fx-leg { animation: none !important; } }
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
      <g className="la-file-chart-line__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-chart-line__real" d="m16 13-3.5 3.5-2-2L8 17" />
        <path className="la-file-chart-line__fx-rest" d="m12.5 16.5-2-2L8 17" />
        <path className="la-file-chart-line__fx-leg" pathLength={1} d="m12.5 16.5 4.95-4.95" />
      </g>
    </svg>
  )
}

export default FileChartLineIcon
