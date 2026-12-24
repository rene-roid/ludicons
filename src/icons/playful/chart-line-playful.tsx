import type { SVGProps } from 'react'

export interface ChartLinePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ski jump: a ball lands on the peak of the line, tips over the edge, races down into the dip and up the long
// slope, and takes off from the end of it into the air; it comes down behind on the axis, hops once and is gone,
// and the slope, which bent under it, comes back up.
const css = `
.la-chart-line-playful .la-chart-line-playful__fx-split, .la-chart-line-playful .la-chart-line-playful__fx-ball { opacity: 0; }
.la-chart-line-playful .la-chart-line-playful__fx-ball-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-line-playful .la-chart-line-playful__fx-split-leg { transform-box: view-box; transform-origin: 14px 14px; }
.la-chart-line-playful:hover .la-chart-line-playful__fx-ball, .la-chart-line-playful.la-on .la-chart-line-playful__fx-ball { animation: la-chart-line-playful-ball 1.15s both; }
.la-chart-line-playful:hover .la-chart-line-playful__fx-ball-x, .la-chart-line-playful.la-on .la-chart-line-playful__fx-ball-x { animation: la-chart-line-playful-ball-x 1.15s both; }
.la-chart-line-playful:hover .la-chart-line-playful__fx-ball-y, .la-chart-line-playful.la-on .la-chart-line-playful__fx-ball-y { animation: la-chart-line-playful-ball-y 1.15s both; }
.la-chart-line-playful:hover .la-chart-line-playful__fx-ball-dot, .la-chart-line-playful.la-on .la-chart-line-playful__fx-ball-dot { animation: la-chart-line-playful-ball-dot 1.15s both; }
.la-chart-line-playful:hover .la-chart-line-playful__line, .la-chart-line-playful.la-on .la-chart-line-playful__line { animation: la-chart-line-playful-line 1.15s both; }
.la-chart-line-playful:hover .la-chart-line-playful__whole, .la-chart-line-playful.la-on .la-chart-line-playful__whole { animation: la-chart-line-playful-whole 1.15s both; }
.la-chart-line-playful:hover .la-chart-line-playful__fx-split, .la-chart-line-playful.la-on .la-chart-line-playful__fx-split { animation: la-chart-line-playful-split 1.15s both; }
.la-chart-line-playful:hover .la-chart-line-playful__fx-split-leg, .la-chart-line-playful.la-on .la-chart-line-playful__fx-split-leg { animation: la-chart-line-playful-split-leg 1.15s both; }
@keyframes la-chart-line-playful-ball {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; animation-timing-function: steps(1, end); }
  94.78%, 100% { opacity: 0; }
}
@keyframes la-chart-line-playful-ball-x {
  0%, 16.52% { transform: translateX(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.61% { transform: translateX(10.05px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.57% { transform: translateX(12.1px); animation-timing-function: cubic-bezier(.4, .3, .8, .8); }
  40.87% { transform: translateX(14px); animation-timing-function: cubic-bezier(.2, .3, .6, .8); }
  53.91% { transform: translateX(16.88px); animation-timing-function: linear; }
  82.61% { transform: translateX(21.7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-line-playful-ball-y {
  0%, 4.35% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  16.52%, 22.61% { transform: translateY(7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.57% { transform: translateY(7.9px); animation-timing-function: cubic-bezier(.4, .3, .8, .8); }
  40.87% { transform: translateY(9.76px); animation-timing-function: cubic-bezier(.2, .3, .6, .8); }
  53.91% { transform: translateY(6.88px); animation-timing-function: linear; }
  64.35% { transform: translateY(3.2px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  82.61% { transform: translateY(18px); animation-timing-function: cubic-bezier(.2, .5, .45, 1); }
  86.96% { transform: translateY(16.7px); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  91.3% { transform: translateY(18px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-line-playful-ball-dot {
  0%, 2.61% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.7%, 87.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.78% { transform: scale(.2); animation-timing-function: steps(1, end); }
  94.96%, 100% { transform: none; }
}
@keyframes la-chart-line-playful-line {
  0%, 16.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.87% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.04%, 100% { transform: none; }
}
@keyframes la-chart-line-playful-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  38.26% { opacity: 0; animation-timing-function: steps(1, end); }
  78.26%, 100% { opacity: 1; }
}
@keyframes la-chart-line-playful-split {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.26% { opacity: 1; animation-timing-function: steps(1, end); }
  78.26%, 100% { opacity: 0; }
}
@keyframes la-chart-line-playful-split-leg {
  0%, 39.13% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  51.3% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  59.13% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-line-playful .la-chart-line-playful__fx-ball, .la-chart-line-playful .la-chart-line-playful__fx-ball-x, .la-chart-line-playful .la-chart-line-playful__fx-ball-y, .la-chart-line-playful .la-chart-line-playful__fx-ball-dot, .la-chart-line-playful .la-chart-line-playful__line, .la-chart-line-playful .la-chart-line-playful__whole, .la-chart-line-playful .la-chart-line-playful__fx-split, .la-chart-line-playful .la-chart-line-playful__fx-split-leg { animation: none !important; } }
`

export function ChartLinePlayfulIcon({ size = 24, animate, className, ...props }: ChartLinePlayfulIconProps) {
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
      className={`la-chart-line-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g className="la-chart-line-playful__line">
        <path className="la-chart-line-playful__whole" d="m19 9-5 5-4-4-3 3" />
        <g className="la-chart-line-playful__fx-split">
          <path className="la-chart-line-playful__fx-split-in" d="m14 14-4-4-3 3" />
          <path className="la-chart-line-playful__fx-split-leg" d="m19 9-5 5" />
        </g>
      </g>
      <g className="la-chart-line-playful__fx-ball">
        <g className="la-chart-line-playful__fx-ball-x">
          <g className="la-chart-line-playful__fx-ball-y">
            <circle className="la-chart-line-playful__fx-ball-dot" cx="0" cy="0" r="1.9" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ChartLinePlayfulIcon
