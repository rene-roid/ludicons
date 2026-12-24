import type { SVGProps } from 'react'

export interface ChartNoAxesColumnIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Up and up: a ball drops onto the lowest column and climbs the chart like stairs, one column at a time, right to
// the top, then takes the leap down off the end. Every column gives under it like a piston and throws it on to the
// next.
const css = `
.la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-ball { opacity: 0; }
.la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-ball-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__col-a, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__col-a { animation: la-chart-no-axes-column-increasing-col-a 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__col-b, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__col-b { animation: la-chart-no-axes-column-increasing-col-b 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__col-c, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__col-c { animation: la-chart-no-axes-column-increasing-col-c 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-ball, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-ball { animation: la-chart-no-axes-column-increasing-ball 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-ball-dot, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-ball-dot { animation: la-chart-no-axes-column-increasing-ball-dot 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-ball-x, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-ball-x { animation: la-chart-no-axes-column-increasing-ball-x 1.25s both; }
.la-chart-no-axes-column-increasing:hover .la-chart-no-axes-column-increasing__fx-ball-y, .la-chart-no-axes-column-increasing.la-on .la-chart-no-axes-column-increasing__fx-ball-y { animation: la-chart-no-axes-column-increasing-ball-y 1.25s both; }
@keyframes la-chart-no-axes-column-increasing-col-a {
  0%, 1.6% { stroke-dasharray: 6.1 99; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  12% { stroke-dasharray: 2.5 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.8% { stroke-dasharray: 1.2 99; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  22.4% { stroke-dasharray: 2.8 99; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  40.8%, 100% { stroke-dasharray: 6.1 99; }
}
@keyframes la-chart-no-axes-column-increasing-col-b {
  0%, 20.4% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  30.8% { stroke-dasharray: 8.5 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.6% { stroke-dasharray: 7.2 99; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  41.2% { stroke-dasharray: 8.8 99; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  59.6%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-no-axes-column-increasing-col-c {
  0%, 39.2% { stroke-dasharray: 18.1 99; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  49.6% { stroke-dasharray: 14.5 99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { stroke-dasharray: 13.2 99; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  60%, 67.6% { stroke-dasharray: 14.8 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { stroke-dasharray: 18.1 99; }
}
@keyframes la-chart-no-axes-column-increasing-ball {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; }
}
@keyframes la-chart-no-axes-column-increasing-ball-dot {
  0%, 3.2% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.6%, 88.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.2% { transform: scale(.2); animation-timing-function: steps(1, end); }
  95.36%, 100% { transform: none; }
}
@keyframes la-chart-no-axes-column-increasing-ball-x {
  0%, 22.4% { transform: translateX(5px); animation-timing-function: linear; }
  30.8%, 41.2% { transform: translateX(12px); animation-timing-function: linear; }
  49.6%, 60% { transform: translateX(19px); animation-timing-function: cubic-bezier(.3, .4, .6, 1); }
  68.4% { transform: translateX(22px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-no-axes-column-increasing-ball-y {
  0%, 4.8% { transform: translateY(10.1px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  12% { transform: translateY(15.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.8% { transform: translateY(16.9px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  22.4% { transform: translateY(15.3px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  28.12% { transform: translateY(8px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  30.8% { transform: translateY(9.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.6% { transform: translateY(10.9px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  41.2% { transform: translateY(9.3px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  46.99% { transform: translateY(2.15px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  49.6% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: translateY(4.9px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  60% { transform: translateY(3.3px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  64.05% { transform: translateY(2.15px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  80% { transform: translateY(20px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  85.6% { transform: translateY(18.4px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  91.2% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__col-a, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__col-b, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__col-c, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-ball, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-ball-dot, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-ball-x, .la-chart-no-axes-column-increasing .la-chart-no-axes-column-increasing__fx-ball-y { animation: none !important; } }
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
      <g className="la-chart-no-axes-column-increasing__fx-ball">
        <g className="la-chart-no-axes-column-increasing__fx-ball-x">
          <g className="la-chart-no-axes-column-increasing__fx-ball-y">
            <circle className="la-chart-no-axes-column-increasing__fx-ball-dot" cx="0" cy="0" r="2" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ChartNoAxesColumnIncreasingIcon
