import type { SVGProps } from 'react'

export interface ChartNoAxesColumnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The trend: the columns drop to stubs, then a fat arrow is struck across the chart, up over the peak and down the
// other side, and every column shoots up under it as it passes; it shows the way for a moment and whips off into its
// own tip, and the columns settle on their values.
const css = `
.la-chart-no-axes-column .la-chart-no-axes-column__fx-line, .la-chart-no-axes-column .la-chart-no-axes-column__fx-head { opacity: 0; }
.la-chart-no-axes-column .la-chart-no-axes-column__fx-head { transform-origin: 0 0; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__col-a, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__col-a { animation: la-chart-no-axes-column-col-a 1.25s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__col-b, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__col-b { animation: la-chart-no-axes-column-col-b 1.25s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__col-c, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__col-c { animation: la-chart-no-axes-column-col-c 1.25s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-line, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-line { animation: la-chart-no-axes-column-line 1.25s both, la-chart-no-axes-column-line-show 1.25s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-head, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-head { animation: la-chart-no-axes-column-line-show 1.25s both, la-chart-no-axes-column-head 1.25s both; }
@keyframes la-chart-no-axes-column-col-a {
  0% { stroke-dasharray: 6.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  19.44% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.04% { stroke-dasharray: 5.6 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 5.6 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 6.1 99; }
}
@keyframes la-chart-no-axes-column-col-b {
  0% { stroke-dasharray: 18.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  30.92% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.52% { stroke-dasharray: 12.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 12.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 18.1 99; }
}
@keyframes la-chart-no-axes-column-col-c {
  0% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  41.15% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.75% { stroke-dasharray: 7.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 7.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-no-axes-column-line {
  0% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.8% { stroke-dasharray: 22.34 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.8% { stroke-dasharray: 22.34 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { stroke-dasharray: 0.1 99; stroke-dashoffset: -22.24; }
}
@keyframes la-chart-no-axes-column-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; }
}
@keyframes la-chart-no-axes-column-head {
  0% { transform: translate(3.4px, 11.2px) rotate(-44.29deg); animation-timing-function: linear; }
  18.4% { transform: translate(3.4px, 11.2px) rotate(-44.29deg); animation-timing-function: linear; }
  31.94% { transform: translate(11.6px, 3.2px) rotate(-44.29deg); animation-timing-function: linear; }
  33.7% { transform: translate(12.8px, 4.08px) rotate(36.03deg); animation-timing-function: linear; }
  44.8% { transform: translate(20.4px, 9.6px) rotate(36.03deg); animation-timing-function: linear; }
  68.8% { transform: translate(20.4px, 9.6px) rotate(36.03deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { transform: translate(21.61px, 10.48px) rotate(36.03deg) scale(0.15); }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column .la-chart-no-axes-column__col-a, .la-chart-no-axes-column .la-chart-no-axes-column__col-b, .la-chart-no-axes-column .la-chart-no-axes-column__col-c, .la-chart-no-axes-column .la-chart-no-axes-column__fx-line, .la-chart-no-axes-column .la-chart-no-axes-column__fx-head { animation: none !important; } }
`

export function ChartNoAxesColumnIcon({ size = 24, animate, className, ...props }: ChartNoAxesColumnIconProps) {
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
      className={`la-chart-no-axes-column${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chart-no-axes-column__col-a" d="M5 21v-6" />
      <path className="la-chart-no-axes-column__col-b" d="M12 21V3" />
      <path className="la-chart-no-axes-column__col-c" d="M19 21V9" />
      <path className="la-chart-no-axes-column__fx-line" strokeWidth={2.2} d="M3.4 11.2L11.6 3.2L20.4 9.6" />
      <path className="la-chart-no-axes-column__fx-head" fill="currentColor" strokeWidth={1.6} d="M1.6 0-2.4-2.7V2.7z" />
    </svg>
  )
}

export default ChartNoAxesColumnIcon
