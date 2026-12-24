import type { SVGProps } from 'react'

export interface ChartNoAxesGanttPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Handed on: a ball runs down the plan like a marble run: it rolls along the first task, drops off its end onto the second,
// runs along that one onto the third and off the end of the project. Each task gives a little as the ball lands on it.
const css = `
.la-chart-no-axes-gantt-playful { overflow: visible; }
.la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__fx-ball { opacity: 0; }
.la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__fx-ball { transform-box: view-box; transform-origin: 0 0; }
.la-chart-no-axes-gantt-playful:hover .la-chart-no-axes-gantt-playful__x, .la-chart-no-axes-gantt-playful.la-on .la-chart-no-axes-gantt-playful__x { animation: la-chart-no-axes-gantt-playful-along 1.3s both; }
.la-chart-no-axes-gantt-playful:hover .la-chart-no-axes-gantt-playful__y, .la-chart-no-axes-gantt-playful.la-on .la-chart-no-axes-gantt-playful__y { animation: la-chart-no-axes-gantt-playful-down 1.3s both; }
.la-chart-no-axes-gantt-playful:hover .la-chart-no-axes-gantt-playful__fx-ball, .la-chart-no-axes-gantt-playful.la-on .la-chart-no-axes-gantt-playful__fx-ball { animation: la-chart-no-axes-gantt-playful-ball-on 1.3s both, la-chart-no-axes-gantt-playful-grow 1.3s both; }
.la-chart-no-axes-gantt-playful:hover .la-chart-no-axes-gantt-playful__one, .la-chart-no-axes-gantt-playful.la-on .la-chart-no-axes-gantt-playful__one { animation: la-chart-no-axes-gantt-playful-give-1 1.3s both; }
.la-chart-no-axes-gantt-playful:hover .la-chart-no-axes-gantt-playful__two, .la-chart-no-axes-gantt-playful.la-on .la-chart-no-axes-gantt-playful__two { animation: la-chart-no-axes-gantt-playful-give-2 1.3s both; }
.la-chart-no-axes-gantt-playful:hover .la-chart-no-axes-gantt-playful__three, .la-chart-no-axes-gantt-playful.la-on .la-chart-no-axes-gantt-playful__three { animation: la-chart-no-axes-gantt-playful-give-3 1.3s both; }
@keyframes la-chart-no-axes-gantt-playful-along {
  0%, 5% { transform: translate(17px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { transform: translate(3.4px, 0px); animation-timing-function: linear; }
  34% { transform: translate(2.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54% { transform: translate(16.4px, 0px); animation-timing-function: linear; }
  57% { transform: translate(17.4px, 0px); animation-timing-function: linear; }
  63% { transform: translate(17.8px, 0px); animation-timing-function: linear; }
  72% { transform: translate(22.2px, 0px); animation-timing-function: linear; }
  92% { transform: translate(25px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-no-axes-gantt-playful-down {
  0%, 24% { transform: translate(0px, 2.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 54% { transform: translate(0px, 9.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 72% { transform: translate(0px, 16.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { transform: translate(0px, 29px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-no-axes-gantt-playful-ball-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  92% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chart-no-axes-gantt-playful-grow {
  0%, 1% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  8%, 100% { transform: none; }
}
@keyframes la-chart-no-axes-gantt-playful-give-1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  6% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-chart-no-axes-gantt-playful-give-2 {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  37% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-chart-no-axes-gantt-playful-give-3 {
  0%, 62% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  66% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__x, .la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__y, .la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__fx-ball, .la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__one, .la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__two, .la-chart-no-axes-gantt-playful .la-chart-no-axes-gantt-playful__three { animation: none !important; } }
`

export function ChartNoAxesGanttPlayfulIcon({ size = 24, animate, className, ...props }: ChartNoAxesGanttPlayfulIconProps) {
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
      className={`la-chart-no-axes-gantt-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chart-no-axes-gantt-playful__one" d="M6 5h12" />
      <path className="la-chart-no-axes-gantt-playful__two" d="M4 12h10" />
      <path className="la-chart-no-axes-gantt-playful__three" d="M12 19h8" />
      <g className="la-chart-no-axes-gantt-playful__x">
        <g className="la-chart-no-axes-gantt-playful__y"><circle className="la-chart-no-axes-gantt-playful__fx-ball" r="2.1" fill="currentColor" stroke="none" /></g>
      </g>
    </svg>
  )
}

export default ChartNoAxesGanttPlayfulIcon
