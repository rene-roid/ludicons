import type { SVGProps } from 'react'

export interface ChartNoAxesColumnDecreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slump: the first column ducks, and a fat trend arrow comes down across the chart, knocking every column down
// as it passes; it points the way for a moment and whips off into its own tip, and the columns settle on their
// values.
const css = `
.la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-line, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-head { opacity: 0; }
.la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-head { transform-origin: 0 0; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__col-a, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__col-a { animation: la-chart-no-axes-column-decreasing-col-a 1.25s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__col-b, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__col-b { animation: la-chart-no-axes-column-decreasing-col-b 1.25s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__col-c, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__col-c { animation: la-chart-no-axes-column-decreasing-col-c 1.25s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__fx-line, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__fx-line { animation: la-chart-no-axes-column-decreasing-line 1.25s both, la-chart-no-axes-column-decreasing-line-show 1.25s both; }
.la-chart-no-axes-column-decreasing:hover .la-chart-no-axes-column-decreasing__fx-head, .la-chart-no-axes-column-decreasing.la-on .la-chart-no-axes-column-decreasing__fx-head { animation: la-chart-no-axes-column-decreasing-line-show 1.25s both, la-chart-no-axes-column-decreasing-head 1.25s both; }
@keyframes la-chart-no-axes-column-decreasing-col-a {
  0% { stroke-dasharray: 18.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 12.4 99; animation-timing-function: linear; }
  17.47% { stroke-dasharray: 12.4 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.07% { stroke-dasharray: 12.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 12.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 18.1 99; }
}
@keyframes la-chart-no-axes-column-decreasing-col-b {
  0% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 12 99; animation-timing-function: linear; }
  29.16% { stroke-dasharray: 12 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.76% { stroke-dasharray: 8.8 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 8.8 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-no-axes-column-decreasing-col-c {
  0% { stroke-dasharray: 6.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { stroke-dasharray: 6 99; animation-timing-function: linear; }
  40.86% { stroke-dasharray: 6 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.46% { stroke-dasharray: 4.4 99; animation-timing-function: linear; }
  74.4% { stroke-dasharray: 4.4 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-dasharray: 6.1 99; }
}
@keyframes la-chart-no-axes-column-decreasing-line {
  0% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 0.05 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.8% { stroke-dasharray: 17.62 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.8% { stroke-dasharray: 17.62 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { stroke-dasharray: 0.1 99; stroke-dashoffset: -17.52; }
}
@keyframes la-chart-no-axes-column-decreasing-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; }
}
@keyframes la-chart-no-axes-column-decreasing-head {
  0% { transform: translate(4.6px, 3.6px) rotate(26.27deg); animation-timing-function: linear; }
  18.4% { transform: translate(4.6px, 3.6px) rotate(26.27deg); animation-timing-function: linear; }
  44.8% { transform: translate(20.4px, 11.4px) rotate(26.27deg); animation-timing-function: linear; }
  68.8% { transform: translate(20.4px, 11.4px) rotate(26.27deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  83.2%, 100% { transform: translate(21.75px, 12.06px) rotate(26.27deg) scale(0.15); }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__col-a, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__col-b, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__col-c, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-line, .la-chart-no-axes-column-decreasing .la-chart-no-axes-column-decreasing__fx-head { animation: none !important; } }
`

export function ChartNoAxesColumnDecreasingIcon({ size = 24, animate, className, ...props }: ChartNoAxesColumnDecreasingIconProps) {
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
      className={`la-chart-no-axes-column-decreasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chart-no-axes-column-decreasing__col-a" d="M5 21V3" />
      <path className="la-chart-no-axes-column-decreasing__col-b" d="M12 21V9" />
      <path className="la-chart-no-axes-column-decreasing__col-c" d="M19 21v-6" />
      <path className="la-chart-no-axes-column-decreasing__fx-line" strokeWidth={2.2} d="M4.6 3.6L20.4 11.4" />
      <path className="la-chart-no-axes-column-decreasing__fx-head" fill="currentColor" strokeWidth={1.6} d="M1.6 0-2.4-2.7V2.7z" />
    </svg>
  )
}

export default ChartNoAxesColumnDecreasingIcon
