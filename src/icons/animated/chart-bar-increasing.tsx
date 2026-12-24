import type { SVGProps } from 'react'

export interface ChartBarIncreasingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Personal best: a ball pops up on the end of every bar and reels it in to the start line. Then they are bowled out
// one after another, each drawing its bar out behind it and each getting further than the one before, the last one
// all the way; there the balls shrink back into the bars.
const css = `
.la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-a, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-b, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-c { opacity: 0; }
.la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-a-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-b-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-c-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__bar-a, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__bar-a { animation: la-chart-bar-increasing-bar-a 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-ball-a, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-ball-a { animation: la-chart-bar-increasing-ball-a 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-ball-a-dot, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-ball-a-dot { animation: la-chart-bar-increasing-ball-a-dot 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__bar-b, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__bar-b { animation: la-chart-bar-increasing-bar-b 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-ball-b, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-ball-b { animation: la-chart-bar-increasing-ball-b 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-ball-b-dot, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-ball-b-dot { animation: la-chart-bar-increasing-ball-b-dot 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__bar-c, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__bar-c { animation: la-chart-bar-increasing-bar-c 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-ball-c, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-ball-c { animation: la-chart-bar-increasing-ball-c 1.2s both; }
.la-chart-bar-increasing:hover .la-chart-bar-increasing__fx-ball-c-dot, .la-chart-bar-increasing.la-on .la-chart-bar-increasing__fx-ball-c-dot { animation: la-chart-bar-increasing-ball-c-dot 1.2s both; }
@keyframes la-chart-bar-increasing-bar-a {
  0%, 7.5% { stroke-dasharray: 3.1 99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 31.67% { stroke-dasharray: 0.1 99; animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  43.33%, 100% { stroke-dasharray: 3.1 99; }
}
@keyframes la-chart-bar-increasing-ball-a {
  0% { opacity: 0; transform: translateX(10px); animation-timing-function: steps(1, end); }
  2.5%, 7.5% { opacity: 1; transform: translateX(10px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 31.67% { opacity: 1; transform: translateX(7px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  43.33%, 65% { opacity: 1; transform: translateX(10px); animation-timing-function: steps(1, end); }
  65.17% { opacity: 0; transform: translateX(10px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-increasing-ball-a-dot {
  0%, 2.5% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 43.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.33% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65% { transform: scale(.45); animation-timing-function: steps(1, end); }
  65.17%, 100% { transform: none; }
}
@keyframes la-chart-bar-increasing-bar-b {
  0%, 7.5% { stroke-dasharray: 8.1 99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 41.67% { stroke-dasharray: 0.1 99; animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  58.33%, 100% { stroke-dasharray: 8.1 99; }
}
@keyframes la-chart-bar-increasing-ball-b {
  0% { opacity: 0; transform: translateX(15px); animation-timing-function: steps(1, end); }
  2.5%, 7.5% { opacity: 1; transform: translateX(15px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 41.67% { opacity: 1; transform: translateX(7px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  58.33%, 80% { opacity: 1; transform: translateX(15px); animation-timing-function: steps(1, end); }
  80.17% { opacity: 0; transform: translateX(15px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-increasing-ball-b-dot {
  0%, 2.5% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 58.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { transform: scale(.45); animation-timing-function: steps(1, end); }
  80.17%, 100% { transform: none; }
}
@keyframes la-chart-bar-increasing-bar-c {
  0%, 7.5% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 53.33% { stroke-dasharray: 0.1 99; animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  75%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-bar-increasing-ball-c {
  0% { opacity: 0; transform: translateX(19px); animation-timing-function: steps(1, end); }
  2.5%, 7.5% { opacity: 1; transform: translateX(19px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 53.33% { opacity: 1; transform: translateX(7px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  75%, 96.67% { opacity: 1; transform: translateX(19px); animation-timing-function: steps(1, end); }
  96.83% { opacity: 0; transform: translateX(19px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-increasing-ball-c-dot {
  0%, 2.5% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96.67% { transform: scale(.45); animation-timing-function: steps(1, end); }
  96.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar-increasing .la-chart-bar-increasing__bar-a, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-a, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-a-dot, .la-chart-bar-increasing .la-chart-bar-increasing__bar-b, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-b, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-b-dot, .la-chart-bar-increasing .la-chart-bar-increasing__bar-c, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-c, .la-chart-bar-increasing .la-chart-bar-increasing__fx-ball-c-dot { animation: none !important; } }
`

export function ChartBarIncreasingIcon({ size = 24, animate, className, ...props }: ChartBarIncreasingIconProps) {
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
      className={`la-chart-bar-increasing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-bar-increasing__bar-b" d="M7 11h8" />
      <path className="la-chart-bar-increasing__bar-c" d="M7 16h12" />
      <path className="la-chart-bar-increasing__bar-a" d="M7 6h3" />
      <g className="la-chart-bar-increasing__fx-ball-a">
        <circle className="la-chart-bar-increasing__fx-ball-a-dot" cx="0" cy="6" r="2.2" fill="currentColor" stroke="none" />
      </g>
      <g className="la-chart-bar-increasing__fx-ball-b">
        <circle className="la-chart-bar-increasing__fx-ball-b-dot" cx="0" cy="11" r="2.2" fill="currentColor" stroke="none" />
      </g>
      <g className="la-chart-bar-increasing__fx-ball-c">
        <circle className="la-chart-bar-increasing__fx-ball-c-dot" cx="0" cy="16" r="2.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ChartBarIncreasingIcon
