import type { SVGProps } from 'react'

export interface ChartNoAxesColumnIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growth: the columns drop to stubs, then a fat trend arrow is struck up across the chart and every column shoots up
// after it as it passes, each higher than the last; the arrow shows the way for a moment and whips off into its own
// tip, and the columns settle on their values.
const css = `
.la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-line, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-head { opacity: 0; }
.la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-head { transform-origin: 0 0; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__col-a, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__col-a { animation: la-chart-no-axes-column-increasing-col-a 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__col-b, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__col-b { animation: la-chart-no-axes-column-increasing-col-b 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__col-c, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__col-c { animation: la-chart-no-axes-column-increasing-col-c 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-line, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-line { animation: la-chart-no-axes-column-increasing-line 1.25s both, la-chart-no-axes-column-increasing-line-show 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-head, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-head { animation: la-chart-no-axes-column-increasing-line-show 1.25s both, la-chart-no-axes-column-increasing-head 1.25s both; }
@keyframes la-chart-no-axes-column-increasing-col-a {
  0% { stroke-dasharray: 6.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  19.3% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.9% { stroke-dasharray: 6 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 6 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 6.1 99; }
}
@keyframes la-chart-no-axes-column-increasing-col-b {
  0% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  30.23% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.83% { stroke-dasharray: 9.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 9.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-no-axes-column-increasing-col-c {
  0% { stroke-dasharray: 18.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  41.17% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.77% { stroke-dasharray: 12.6 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 12.6 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 18.1 99; }
}
@keyframes la-chart-no-axes-column-increasing-line {
  0% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.8% { stroke-dasharray: 18.66 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.8% { stroke-dasharray: 18.66 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { stroke-dasharray: 0.1 99; stroke-dashoffset: -18.56; }
}
@keyframes la-chart-no-axes-column-increasing-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; }
}
@keyframes la-chart-no-axes-column-increasing-head {
  0% { transform: translate(3.4px, 10.8px) rotate(-25.05deg); animation-timing-function: linear; }
  18.4% { transform: translate(3.4px, 10.8px) rotate(-25.05deg); animation-timing-function: linear; }
  44.8% { transform: translate(20.3px, 2.9px) rotate(-25.05deg); animation-timing-function: linear; }
  68.8% { transform: translate(20.3px, 2.9px) rotate(-25.05deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { transform: translate(21.66px, 2.26px) rotate(-25.05deg) scale(0.15); }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__col-a, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__col-b, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__col-c, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-line, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-head { animation: none !important; } }
`

export function ChartNoAxesColumnIncreasingIcon({ size = 24, animate, className, ...props }: ChartNoAxesColumnIncreasingIconProps) {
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
      className={`la-chart-no-axes-column-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chart-no-axes-column-increasing__col-a" d="M5 21v-6" />
      <path className="la-chart-no-axes-column-increasing__col-b" d="M12 21V9" />
      <path className="la-chart-no-axes-column-increasing__col-c" d="M19 21V3" />
      <path className="la-chart-no-axes-column-increasing__fx-line" strokeWidth={2.2} d="M3.4 10.8L20.3 2.9" />
      <path className="la-chart-no-axes-column-increasing__fx-head" fill="currentColor" strokeWidth={1.6} d="M1.6 0-2.4-2.7V2.7z" />
    </svg>
  )
}

export default ChartNoAxesColumnIncreasingIcon
