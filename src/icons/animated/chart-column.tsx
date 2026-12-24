import type { SVGProps } from 'react'

export interface ChartColumnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The trend: the columns drop to stubs, then a fat arrow is struck across the chart, up over the peak and down the
// other side, and every column shoots up under it as it passes; it shows the way for a moment and whips off into its
// own tip, and the columns settle on their values.
const css = `
.la-chart-column .la-chart-column__fx-line, .la-chart-column .la-chart-column__fx-head { opacity: 0; }
.la-chart-column .la-chart-column__fx-head { transform-origin: 0 0; }
.la-chart-column:hover .la-chart-column__col-a, .la-chart-column.la-on .la-chart-column__col-a { animation: la-chart-column-col-a 1.25s both; }
.la-chart-column:hover .la-chart-column__col-b, .la-chart-column.la-on .la-chart-column__col-b { animation: la-chart-column-col-b 1.25s both; }
.la-chart-column:hover .la-chart-column__col-c, .la-chart-column.la-on .la-chart-column__col-c { animation: la-chart-column-col-c 1.25s both; }
.la-chart-column:hover .la-chart-column__fx-line, .la-chart-column.la-on .la-chart-column__fx-line { animation: la-chart-column-line 1.25s both, la-chart-column-line-show 1.25s both; }
.la-chart-column:hover .la-chart-column__fx-head, .la-chart-column.la-on .la-chart-column__fx-head { animation: la-chart-column-line-show 1.25s both, la-chart-column-head 1.25s both; }
@keyframes la-chart-column-col-a {
  0% { stroke-dasharray: 3.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  19.58% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.18% { stroke-dasharray: 2.2 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 2.2 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 3.1 99; }
}
@keyframes la-chart-column-col-b {
  0% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  30.94% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.54% { stroke-dasharray: 8.6 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 8.6 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-column-col-c {
  0% { stroke-dasharray: 8.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  39.82% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.42% { stroke-dasharray: 4.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 4.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 8.1 99; }
}
@keyframes la-chart-column-line {
  0% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.8% { stroke-dasharray: 18.48 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.8% { stroke-dasharray: 18.48 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { stroke-dasharray: 0.1 99; stroke-dashoffset: -18.38; }
}
@keyframes la-chart-column-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; }
}
@keyframes la-chart-column-head {
  0% { transform: translate(6.8px, 10.6px) rotate(-51.91deg); animation-timing-function: linear; }
  18.4% { transform: translate(6.8px, 10.6px) rotate(-51.91deg); animation-timing-function: linear; }
  31.83% { transform: translate(12.6px, 3.2px) rotate(-51.91deg); animation-timing-function: linear; }
  33.59% { transform: translate(13.59px, 3.93px) rotate(36.49deg); animation-timing-function: linear; }
  44.8% { transform: translate(19.9px, 8.6px) rotate(36.49deg); animation-timing-function: linear; }
  68.8% { transform: translate(19.9px, 8.6px) rotate(36.49deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { transform: translate(21.11px, 9.49px) rotate(36.49deg) scale(0.15); }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column .la-chart-column__col-a, .la-chart-column .la-chart-column__col-b, .la-chart-column .la-chart-column__col-c, .la-chart-column .la-chart-column__fx-line, .la-chart-column .la-chart-column__fx-head { animation: none !important; } }
`

export function ChartColumnIcon({ size = 24, animate, className, ...props }: ChartColumnIconProps) {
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
      className={`la-chart-column${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-column__col-c" d="M18 17V9" />
      <path className="la-chart-column__col-b" d="M13 17V5" />
      <path className="la-chart-column__col-a" d="M8 17v-3" />
      <path className="la-chart-column__fx-line" strokeWidth={2.2} d="M6.8 10.6L12.6 3.2L19.9 8.6" />
      <path className="la-chart-column__fx-head" fill="currentColor" strokeWidth={1.6} d="M1.6 0-2.4-2.7V2.7z" />
    </svg>
  )
}

export default ChartColumnIcon
