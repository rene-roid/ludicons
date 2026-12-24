import type { SVGProps } from 'react'

export interface ChartPieIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Exploded slice: the slice is pushed into the pie, then pops out away from the centre, filling up solid from its
// tip like the one that counts, the rest of the pie giving a little the other way; it hangs out a beat, then
// empties and slides back in. The slice already touches the frame on its outer side, so popping out of the pie
// means popping out of the frame.
const css = `
.la-chart-pie { overflow: visible; }
.la-chart-pie .la-chart-pie__fx-ink { opacity: 0; }
.la-chart-pie .la-chart-pie__fx-ink { transform-box: view-box; transform-origin: 12px 12px; }
.la-chart-pie:hover .la-chart-pie__slice, .la-chart-pie.la-on .la-chart-pie__slice { animation: la-chart-pie-slice 1.1s both; }
.la-chart-pie:hover .la-chart-pie__fx-ink, .la-chart-pie.la-on .la-chart-pie__fx-ink { animation: la-chart-pie-ink 1.1s both; }
.la-chart-pie:hover .la-chart-pie__rest, .la-chart-pie.la-on .la-chart-pie__rest { animation: la-chart-pie-rest 1.1s both; }
@keyframes la-chart-pie-slice {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12.73% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 63.64% { transform: translate(2.2px, -2.2px); animation-timing-function: ease-in-out; }
  87.27%, 100% { transform: none; }
}
@keyframes la-chart-pie-ink {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  14.55% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  34.55%, 61.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  81.82% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  82% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-chart-pie-rest {
  0%, 14.55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 63.64% { transform: translate(-.5px, .5px); animation-timing-function: ease-in-out; }
  86.36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-pie .la-chart-pie__slice, .la-chart-pie .la-chart-pie__fx-ink, .la-chart-pie .la-chart-pie__rest { animation: none !important; } }
`

export function ChartPieIcon({ size = 24, animate, className, ...props }: ChartPieIconProps) {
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
      className={`la-chart-pie${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-chart-pie__slice">
        <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
        <path className="la-chart-pie__fx-ink" fill="currentColor" stroke="none" d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
      </g>
      <path className="la-chart-pie__rest" d="M21.21 15.89A10 10 0 1 1 8 2.83" />
    </svg>
  )
}

export default ChartPieIcon
