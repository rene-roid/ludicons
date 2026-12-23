import type { SVGProps } from 'react'

export interface FileChartColumnIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growth: the bars sink flat as the page is tipped back; it is slapped down and they shoot up one after another like
// steps, the tallest last.
// The bars are dashed stand-ins (dash length = value) swapped in while it plays, so their caps stay round.
const css = `
.la-file-chart-column-increasing__fx-bar-1, .la-file-chart-column-increasing__fx-bar-2, .la-file-chart-column-increasing__fx-bar-3 { opacity: 0; }
.la-file-chart-column-increasing__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__page, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__page { animation: la-file-chart-column-increasing-handle 1s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__real, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__real { animation: la-file-chart-column-increasing-off 1s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__fx-bar-1, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__fx-bar-1 { animation: la-file-chart-column-increasing-bar-1 1s both, la-file-chart-column-increasing-on 1s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__fx-bar-2, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__fx-bar-2 { animation: la-file-chart-column-increasing-bar-2 1s both, la-file-chart-column-increasing-on 1s both; }
.la-file-chart-column-increasing:hover .la-file-chart-column-increasing__fx-bar-3, .la-file-chart-column-increasing.la-on .la-file-chart-column-increasing__fx-bar-3 { animation: la-file-chart-column-increasing-bar-3 1s both, la-file-chart-column-increasing-on 1s both; }
@keyframes la-file-chart-column-increasing-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-chart-column-increasing-bar-1 {
  0% { stroke-dasharray: 0.2500 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  20%, 38% { stroke-dasharray: 0.0500 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { stroke-dasharray: 0.2500 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-column-increasing-bar-2 {
  0% { stroke-dasharray: 0.5000 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  22%, 53% { stroke-dasharray: 0.0500 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 100% { stroke-dasharray: 0.5000 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-column-increasing-bar-3 {
  0% { stroke-dasharray: 0.7500 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  24%, 68% { stroke-dasharray: 0.0500 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { stroke-dasharray: 0.7500 2; stroke-dashoffset: 0; }
}
@keyframes la-file-chart-column-increasing-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-file-chart-column-increasing-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-chart-column-increasing .la-file-chart-column-increasing__page, .la-file-chart-column-increasing .la-file-chart-column-increasing__real, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-bar-1, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-bar-2, .la-file-chart-column-increasing .la-file-chart-column-increasing__fx-bar-3 { animation: none !important; } }
`

export function FileChartColumnIncreasingIcon({ size = 24, animate, className, ...props }: FileChartColumnIncreasingIconProps) {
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
      className={`la-file-chart-column-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-file-chart-column-increasing__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-chart-column-increasing__real" d="M8 18v-2" />
        <path className="la-file-chart-column-increasing__real" d="M12 18v-4" />
        <path className="la-file-chart-column-increasing__real" d="M16 18v-6" />
        <path className="la-file-chart-column-increasing__fx-bar-1" pathLength={1} d="M8 18V10" />
        <path className="la-file-chart-column-increasing__fx-bar-2" pathLength={1} d="M12 18V10" />
        <path className="la-file-chart-column-increasing__fx-bar-3" pathLength={1} d="M16 18V10" />
      </g>
    </svg>
  )
}

export default FileChartColumnIncreasingIcon
