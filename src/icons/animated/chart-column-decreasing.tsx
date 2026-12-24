import type { SVGProps } from 'react'

export interface ChartColumnDecreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slump: the first column ducks, and a fat trend arrow comes down across the chart, knocking every column down
// as it passes; it points the way for a moment and whips off into its own tip, and the columns settle on their
// values.
const css = `
.la-chart-column-decreasing .la-chart-column-decreasing__fx-line, .la-chart-column-decreasing .la-chart-column-decreasing__fx-head { opacity: 0; }
.la-chart-column-decreasing .la-chart-column-decreasing__fx-head { transform-origin: 0 0; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__col-a, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__col-a { animation: la-chart-column-decreasing-col-a 1.25s both; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__col-b, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__col-b { animation: la-chart-column-decreasing-col-b 1.25s both; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__col-c, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__col-c { animation: la-chart-column-decreasing-col-c 1.25s both; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__fx-line, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__fx-line { animation: la-chart-column-decreasing-line 1.25s both, la-chart-column-decreasing-line-show 1.25s both; }
.la-chart-column-decreasing:hover .la-chart-column-decreasing__fx-head, .la-chart-column-decreasing.la-on .la-chart-column-decreasing__fx-head { animation: la-chart-column-decreasing-line-show 1.25s both, la-chart-column-decreasing-head 1.25s both; }
@keyframes la-chart-column-decreasing-col-a {
  0% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 7.8 99; animation-timing-function: linear; }
  15.91% { stroke-dasharray: 7.8 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.51% { stroke-dasharray: 7.8 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 7.8 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-column-decreasing-col-b {
  0% { stroke-dasharray: 8.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 8 99; animation-timing-function: linear; }
  27.09% { stroke-dasharray: 8 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.69% { stroke-dasharray: 5 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 5 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 8.1 99; }
}
@keyframes la-chart-column-decreasing-col-c {
  0% { stroke-dasharray: 3.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 3 99; animation-timing-function: linear; }
  38.28% { stroke-dasharray: 3 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.88% { stroke-dasharray: 1.6 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 1.6 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 3.1 99; }
}
@keyframes la-chart-column-decreasing-line {
  0% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.8% { stroke-dasharray: 13.67 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.8% { stroke-dasharray: 13.67 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { stroke-dasharray: 0.1 99; stroke-dashoffset: -13.57; }
}
@keyframes la-chart-column-decreasing-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; }
}
@keyframes la-chart-column-decreasing-head {
  0% { transform: translate(8.4px, 3.9px) rotate(30.32deg); animation-timing-function: linear; }
  18.4% { transform: translate(8.4px, 3.9px) rotate(30.32deg); animation-timing-function: linear; }
  44.8% { transform: translate(20.2px, 10.8px) rotate(30.32deg); animation-timing-function: linear; }
  68.8% { transform: translate(20.2px, 10.8px) rotate(30.32deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { transform: translate(21.49px, 11.56px) rotate(30.32deg) scale(0.15); }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-decreasing .la-chart-column-decreasing__col-a, .la-chart-column-decreasing .la-chart-column-decreasing__col-b, .la-chart-column-decreasing .la-chart-column-decreasing__col-c, .la-chart-column-decreasing .la-chart-column-decreasing__fx-line, .la-chart-column-decreasing .la-chart-column-decreasing__fx-head { animation: none !important; } }
`

export function ChartColumnDecreasingIcon({ size = 24, animate, className, ...props }: ChartColumnDecreasingIconProps) {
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
      className={`la-chart-column-decreasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-column-decreasing__col-b" d="M13 17V9" />
      <path className="la-chart-column-decreasing__col-c" d="M18 17v-3" />
      <path className="la-chart-column-decreasing__col-a" d="M8 17V5" />
      <path className="la-chart-column-decreasing__fx-line" strokeWidth={2.2} d="M8.4 3.9L20.2 10.8" />
      <path className="la-chart-column-decreasing__fx-head" fill="currentColor" strokeWidth={1.6} d="M1.6 0-2.4-2.7V2.7z" />
    </svg>
  )
}

export default ChartColumnDecreasingIcon
