import type { SVGProps } from 'react'

export interface ChartColumnIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growth: the columns drop to stubs, then a fat trend arrow is struck up across the chart and every column shoots up
// after it as it passes, each higher than the last; the arrow shows the way for a moment and whips off into its own
// tip, and the columns settle on their values.
const css = `
.la-chart-column-increasing .la-chart-column-increasing__fx-line, .la-chart-column-increasing .la-chart-column-increasing__fx-head { opacity: 0; }
.la-chart-column-increasing .la-chart-column-increasing__fx-head { transform-origin: 0 0; }
.la-chart-column-increasing:hover .la-chart-column-increasing__col-a, .la-chart-column-increasing.la-on .la-chart-column-increasing__col-a { animation: la-chart-column-increasing-col-a 1.25s both; }
.la-chart-column-increasing:hover .la-chart-column-increasing__col-b, .la-chart-column-increasing.la-on .la-chart-column-increasing__col-b { animation: la-chart-column-increasing-col-b 1.25s both; }
.la-chart-column-increasing:hover .la-chart-column-increasing__col-c, .la-chart-column-increasing.la-on .la-chart-column-increasing__col-c { animation: la-chart-column-increasing-col-c 1.25s both; }
.la-chart-column-increasing:hover .la-chart-column-increasing__fx-line, .la-chart-column-increasing.la-on .la-chart-column-increasing__fx-line { animation: la-chart-column-increasing-line 1.25s both, la-chart-column-increasing-line-show 1.25s both; }
.la-chart-column-increasing:hover .la-chart-column-increasing__fx-head, .la-chart-column-increasing.la-on .la-chart-column-increasing__fx-head { animation: la-chart-column-increasing-line-show 1.25s both, la-chart-column-increasing-head 1.25s both; }
@keyframes la-chart-column-increasing-col-a {
  0% { stroke-dasharray: 3.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  18.42% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.02% { stroke-dasharray: 2.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 2.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 3.1 99; }
}
@keyframes la-chart-column-increasing-col-b {
  0% { stroke-dasharray: 8.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  28.58% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.18% { stroke-dasharray: 5.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 5.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 8.1 99; }
}
@keyframes la-chart-column-increasing-col-c {
  0% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 1.4 99; animation-timing-function: linear; }
  38.73% { stroke-dasharray: 1.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.33% { stroke-dasharray: 8.2 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 8.2 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-column-increasing-line {
  0% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.8% { stroke-dasharray: 15.11 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.8% { stroke-dasharray: 15.11 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { stroke-dasharray: 0.1 99; stroke-dashoffset: -15.01; }
}
@keyframes la-chart-column-increasing-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; }
}
@keyframes la-chart-column-increasing-head {
  0% { transform: translate(7.2px, 10.6px) rotate(-30.64deg); animation-timing-function: linear; }
  18.4% { transform: translate(7.2px, 10.6px) rotate(-30.64deg); animation-timing-function: linear; }
  44.8% { transform: translate(20.2px, 2.9px) rotate(-30.64deg); animation-timing-function: linear; }
  68.8% { transform: translate(20.2px, 2.9px) rotate(-30.64deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { transform: translate(21.49px, 2.14px) rotate(-30.64deg) scale(0.15); }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-increasing .la-chart-column-increasing__col-a, .la-chart-column-increasing .la-chart-column-increasing__col-b, .la-chart-column-increasing .la-chart-column-increasing__col-c, .la-chart-column-increasing .la-chart-column-increasing__fx-line, .la-chart-column-increasing .la-chart-column-increasing__fx-head { animation: none !important; } }
`

export function ChartColumnIncreasingIcon({ size = 24, animate, className, ...props }: ChartColumnIncreasingIconProps) {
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
      className={`la-chart-column-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-column-increasing__col-b" d="M13 17V9" />
      <path className="la-chart-column-increasing__col-c" d="M18 17V5" />
      <path className="la-chart-column-increasing__col-a" d="M8 17v-3" />
      <path className="la-chart-column-increasing__fx-line" strokeWidth={2.2} d="M7.2 10.6L20.2 2.9" />
      <path className="la-chart-column-increasing__fx-head" fill="currentColor" strokeWidth={1.6} d="M1.6 0-2.4-2.7V2.7z" />
    </svg>
  )
}

export default ChartColumnIncreasingIcon
