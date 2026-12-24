import type { SVGProps } from 'react'

export interface ChartBarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bar chart race: a ball pops up on the end of every bar and reels it in to the start line. They are off, each
// drawing its bar out behind it: the bottom one takes the lead, the top one gives up early, and the middle one
// comes from behind, overtakes and wins; at the finish the balls shrink back into the bars.
const css = `
.la-chart-bar .la-chart-bar__fx-ball-a, .la-chart-bar .la-chart-bar__fx-ball-b, .la-chart-bar .la-chart-bar__fx-ball-c { opacity: 0; }
.la-chart-bar .la-chart-bar__fx-ball-a-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-bar .la-chart-bar__fx-ball-b-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-bar .la-chart-bar__fx-ball-c-dot { transform-box: fill-box; transform-origin: center; }
.la-chart-bar:hover .la-chart-bar__bar-a, .la-chart-bar.la-on .la-chart-bar__bar-a { animation: la-chart-bar-bar-a 1.2s both; }
.la-chart-bar:hover .la-chart-bar__fx-ball-a, .la-chart-bar.la-on .la-chart-bar__fx-ball-a { animation: la-chart-bar-ball-a 1.2s both; }
.la-chart-bar:hover .la-chart-bar__fx-ball-a-dot, .la-chart-bar.la-on .la-chart-bar__fx-ball-a-dot { animation: la-chart-bar-ball-a-dot 1.2s both; }
.la-chart-bar:hover .la-chart-bar__bar-b, .la-chart-bar.la-on .la-chart-bar__bar-b { animation: la-chart-bar-bar-b 1.2s both; }
.la-chart-bar:hover .la-chart-bar__fx-ball-b, .la-chart-bar.la-on .la-chart-bar__fx-ball-b { animation: la-chart-bar-ball-b 1.2s both; }
.la-chart-bar:hover .la-chart-bar__fx-ball-b-dot, .la-chart-bar.la-on .la-chart-bar__fx-ball-b-dot { animation: la-chart-bar-ball-b-dot 1.2s both; }
.la-chart-bar:hover .la-chart-bar__bar-c, .la-chart-bar.la-on .la-chart-bar__bar-c { animation: la-chart-bar-bar-c 1.2s both; }
.la-chart-bar:hover .la-chart-bar__fx-ball-c, .la-chart-bar.la-on .la-chart-bar__fx-ball-c { animation: la-chart-bar-ball-c 1.2s both; }
.la-chart-bar:hover .la-chart-bar__fx-ball-c-dot, .la-chart-bar.la-on .la-chart-bar__fx-ball-c-dot { animation: la-chart-bar-ball-c-dot 1.2s both; }
@keyframes la-chart-bar-bar-a {
  0%, 7.5% { stroke-dasharray: 3.1 99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 33.33% { stroke-dasharray: 0.1 99; animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  46.67%, 100% { stroke-dasharray: 3.1 99; }
}
@keyframes la-chart-bar-ball-a {
  0% { opacity: 0; transform: translateX(10px); animation-timing-function: steps(1, end); }
  2.5%, 7.5% { opacity: 1; transform: translateX(10px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 33.33% { opacity: 1; transform: translateX(7px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  46.67%, 68.33% { opacity: 1; transform: translateX(10px); animation-timing-function: steps(1, end); }
  68.5% { opacity: 0; transform: translateX(10px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-ball-a-dot {
  0%, 2.5% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 46.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33% { transform: scale(.45); animation-timing-function: steps(1, end); }
  68.5%, 100% { transform: none; }
}
@keyframes la-chart-bar-bar-b {
  0%, 7.5% { stroke-dasharray: 12.1 99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 33.33% { stroke-dasharray: 0.1 99; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  50% { stroke-dasharray: 4.1 99; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  71.67%, 100% { stroke-dasharray: 12.1 99; }
}
@keyframes la-chart-bar-ball-b {
  0% { opacity: 0; transform: translateX(19px); animation-timing-function: steps(1, end); }
  2.5%, 7.5% { opacity: 1; transform: translateX(19px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 33.33% { opacity: 1; transform: translateX(7px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  50% { opacity: 1; transform: translateX(11px); animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  71.67%, 93.33% { opacity: 1; transform: translateX(19px); animation-timing-function: steps(1, end); }
  93.5% { opacity: 0; transform: translateX(19px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-ball-b-dot {
  0%, 2.5% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 71.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.67% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.33% { transform: scale(.45); animation-timing-function: steps(1, end); }
  93.5%, 100% { transform: none; }
}
@keyframes la-chart-bar-bar-c {
  0%, 7.5% { stroke-dasharray: 8.1 99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 33.33% { stroke-dasharray: 0.1 99; animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  55%, 100% { stroke-dasharray: 8.1 99; }
}
@keyframes la-chart-bar-ball-c {
  0% { opacity: 0; transform: translateX(15px); animation-timing-function: steps(1, end); }
  2.5%, 7.5% { opacity: 1; transform: translateX(15px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67%, 33.33% { opacity: 1; transform: translateX(7px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  55%, 76.67% { opacity: 1; transform: translateX(15px); animation-timing-function: steps(1, end); }
  76.83% { opacity: 0; transform: translateX(15px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-ball-c-dot {
  0%, 2.5% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.67% { transform: scale(.45); animation-timing-function: steps(1, end); }
  76.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar .la-chart-bar__bar-a, .la-chart-bar .la-chart-bar__fx-ball-a, .la-chart-bar .la-chart-bar__fx-ball-a-dot, .la-chart-bar .la-chart-bar__bar-b, .la-chart-bar .la-chart-bar__fx-ball-b, .la-chart-bar .la-chart-bar__fx-ball-b-dot, .la-chart-bar .la-chart-bar__bar-c, .la-chart-bar .la-chart-bar__fx-ball-c, .la-chart-bar .la-chart-bar__fx-ball-c-dot { animation: none !important; } }
`

export function ChartBarIcon({ size = 24, animate, className, ...props }: ChartBarIconProps) {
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
      className={`la-chart-bar${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-bar__bar-c" d="M7 16h8" />
      <path className="la-chart-bar__bar-b" d="M7 11h12" />
      <path className="la-chart-bar__bar-a" d="M7 6h3" />
      <g className="la-chart-bar__fx-ball-a">
        <circle className="la-chart-bar__fx-ball-a-dot" cx="0" cy="6" r="2.2" fill="currentColor" stroke="none" />
      </g>
      <g className="la-chart-bar__fx-ball-b">
        <circle className="la-chart-bar__fx-ball-b-dot" cx="0" cy="11" r="2.2" fill="currentColor" stroke="none" />
      </g>
      <g className="la-chart-bar__fx-ball-c">
        <circle className="la-chart-bar__fx-ball-c-dot" cx="0" cy="16" r="2.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ChartBarIcon
