import type { SVGProps } from 'react'

export interface ChartGanttIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The deadline moves up: a deadline line drops in at the right and drives the task bars back toward the axis, where they jam and
// get squeezed shorter; it backs off and the tasks slide out to their dates again, one after another.
// The bars are dashed stand-ins (dash length = duration), so the caps stay round at every length.
const css = `
.la-chart-gantt .la-chart-gantt__fx-b0, .la-chart-gantt .la-chart-gantt__fx-b1, .la-chart-gantt .la-chart-gantt__fx-b2, .la-chart-gantt .la-chart-gantt__fx-deadline { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-chart-gantt:hover .la-chart-gantt__real, .la-chart-gantt.la-on .la-chart-gantt__real { animation: la-chart-gantt-off 1.05s both; }
.la-chart-gantt:hover .la-chart-gantt__fx-b0, .la-chart-gantt.la-on .la-chart-gantt__fx-b0 { animation: la-chart-gantt-b0 1.05s linear both, la-chart-gantt-on 1.05s both; }
.la-chart-gantt:hover .la-chart-gantt__fx-b1, .la-chart-gantt.la-on .la-chart-gantt__fx-b1 { animation: la-chart-gantt-b1 1.05s linear both, la-chart-gantt-on 1.05s both; }
.la-chart-gantt:hover .la-chart-gantt__fx-b2, .la-chart-gantt.la-on .la-chart-gantt__fx-b2 { animation: la-chart-gantt-b2 1.05s linear both, la-chart-gantt-on 1.05s both; }
.la-chart-gantt:hover .la-chart-gantt__fx-deadline, .la-chart-gantt.la-on .la-chart-gantt__fx-deadline { animation: la-chart-gantt-push 1.05s both, la-chart-gantt-drop 1.05s both; }
@keyframes la-chart-gantt-off {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.5% { opacity: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 1; }
}
@keyframes la-chart-gantt-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.5% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-chart-gantt-b0 {
  0%, 20% { transform: translateX(0px); stroke-dasharray: 8 40; }
  23.3% { transform: translateX(-0.36px); stroke-dasharray: 8 40; }
  26.7% { transform: translateX(-1.81px); stroke-dasharray: 8 40; }
  30% { transform: translateX(-3.13px); stroke-dasharray: 8 40; }
  33.3% { transform: translateX(-3.5px); stroke-dasharray: 7.4 40; }
  36.7% { transform: translateX(-3.5px); stroke-dasharray: 6.8 40; }
  40% { transform: translateX(-3.5px); stroke-dasharray: 6.54 40; }
  43.3%, 56.7% { transform: translateX(-3.5px); stroke-dasharray: 6.5 40; }
  60% { transform: translateX(-2.71px); stroke-dasharray: 6.84 40; }
  63.3% { transform: translateX(-1.65px); stroke-dasharray: 7.29 40; }
  66.7% { transform: translateX(-0.95px); stroke-dasharray: 7.59 40; }
  70% { transform: translateX(-0.56px); stroke-dasharray: 7.76 40; }
  73.3% { transform: translateX(-0.33px); stroke-dasharray: 7.86 40; }
  76.7% { transform: translateX(-0.18px); stroke-dasharray: 7.92 40; }
  80% { transform: translateX(-0.09px); stroke-dasharray: 7.96 40; }
  83.3% { transform: translateX(-0.04px); stroke-dasharray: 7.98 40; }
  86.7% { transform: translateX(-0.01px); stroke-dasharray: 7.99 40; }
  90%, 100% { transform: translateX(0px); stroke-dasharray: 8 40; }
}
@keyframes la-chart-gantt-b1 {
  0%, 26.7% { transform: translateX(0px); stroke-dasharray: 7 40; }
  30% { transform: translateX(-0.13px); stroke-dasharray: 7 40; }
  33.3% { transform: translateX(-1.1px); stroke-dasharray: 7 40; }
  36.7% { transform: translateX(-1.5px); stroke-dasharray: 6.8 40; }
  40% { transform: translateX(-1.5px); stroke-dasharray: 6.54 40; }
  43.3%, 53.3% { transform: translateX(-1.5px); stroke-dasharray: 6.5 40; }
  56.7% { transform: translateX(-1.05px); stroke-dasharray: 6.65 40; }
  60% { transform: translateX(-0.63px); stroke-dasharray: 6.79 40; }
  63.3% { transform: translateX(-0.37px); stroke-dasharray: 6.88 40; }
  66.7% { transform: translateX(-0.21px); stroke-dasharray: 6.93 40; }
  70% { transform: translateX(-0.12px); stroke-dasharray: 6.96 40; }
  73.3% { transform: translateX(-0.07px); stroke-dasharray: 6.98 40; }
  76.7% { transform: translateX(-0.03px); stroke-dasharray: 6.99 40; }
  80% { transform: translateX(-0.02px); stroke-dasharray: 6.99 40; }
  83.3%, 100% { transform: translateX(0px); stroke-dasharray: 7 40; }
}
@keyframes la-chart-gantt-b2 {
  0%, 20% { transform: translateX(0px); stroke-dasharray: 6 40; }
  23.3% { transform: translateX(-0.36px); stroke-dasharray: 6 40; }
  26.7% { transform: translateX(-1.81px); stroke-dasharray: 6 40; }
  30% { transform: translateX(-3.13px); stroke-dasharray: 6 40; }
  33.3% { transform: translateX(-4.1px); stroke-dasharray: 6 40; }
  36.7% { transform: translateX(-4.7px); stroke-dasharray: 6 40; }
  40% { transform: translateX(-4.96px); stroke-dasharray: 6 40; }
  43.3%, 60% { transform: translateX(-5px); stroke-dasharray: 6 40; }
  63.3% { transform: translateX(-4.25px); stroke-dasharray: 6 40; }
  66.7% { transform: translateX(-2.59px); stroke-dasharray: 6 40; }
  70% { transform: translateX(-1.52px); stroke-dasharray: 6 40; }
  73.3% { transform: translateX(-0.9px); stroke-dasharray: 6 40; }
  76.7% { transform: translateX(-0.52px); stroke-dasharray: 6 40; }
  80% { transform: translateX(-0.29px); stroke-dasharray: 6 40; }
  83.3% { transform: translateX(-0.16px); stroke-dasharray: 6 40; }
  86.7% { transform: translateX(-0.07px); stroke-dasharray: 6 40; }
  90% { transform: translateX(-0.03px); stroke-dasharray: 6 40; }
  93.3%, 100% { transform: translateX(0px); stroke-dasharray: 6 40; }
}
@keyframes la-chart-gantt-push {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  42%, 52% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-chart-gantt-drop {
  0% { opacity: 0; stroke-dashoffset: .8; stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dashoffset: .8; stroke-dasharray: 1.05 2.1; animation-timing-function: ease-out; }
  11%, 68% { opacity: 1; stroke-dashoffset: 0; stroke-dasharray: 1.05 2.1; animation-timing-function: ease-in; }
  78% { opacity: 1; stroke-dashoffset: .8; stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; stroke-dashoffset: .8; stroke-dasharray: 1.05 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-gantt .la-chart-gantt__real, .la-chart-gantt .la-chart-gantt__fx-b0, .la-chart-gantt .la-chart-gantt__fx-b1, .la-chart-gantt .la-chart-gantt__fx-b2, .la-chart-gantt .la-chart-gantt__fx-deadline { animation: none !important; } }
`

export function ChartGanttIcon({ size = 24, animate, className, ...props }: ChartGanttIconProps) {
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
      className={`la-chart-gantt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g className="la-chart-gantt__real">
      <path d="M10 6h8" />
      <path d="M8 11h7" />
      <path d="M12 16h6" />
      </g>
      <path className="la-chart-gantt__fx-b0" d="M10 6h12" />
      <path className="la-chart-gantt__fx-b1" d="M8 11h12" />
      <path className="la-chart-gantt__fx-b2" d="M12 16h12" />
      <path className="la-chart-gantt__fx-deadline" pathLength={1} d="M22 4v13" />
    </svg>
  )
}

export default ChartGanttIcon
