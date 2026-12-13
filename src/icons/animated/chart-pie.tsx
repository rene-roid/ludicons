import type { SVGProps } from 'react'

export interface ChartPieIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Exploded slice: the highlighted slice sinks into the pie for a moment, then pops out along its middle, away from
// the centre, while the rest of the pie is pushed back the other way; it hangs out a beat, then both close up again.
// Both parts already touch the frame edge on their outer side (about 1u of room each), so they move apart together.
const css = `
.la-chart-pie:hover .la-chart-pie__slice, .la-chart-pie.la-on .la-chart-pie__slice { animation: la-chart-pie-slice 1s both; }
.la-chart-pie:hover .la-chart-pie__rest, .la-chart-pie.la-on .la-chart-pie__rest { animation: la-chart-pie-rest 1s both; }
@keyframes la-chart-pie-slice {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translate(-.5px, .5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 60% { transform: translate(1px, -1px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-chart-pie-rest {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 62% { transform: translate(-1px, 1px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-pie .la-chart-pie__slice, .la-chart-pie .la-chart-pie__rest { animation: none !important; } }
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
      <path className="la-chart-pie__slice" d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
      <path className="la-chart-pie__rest" d="M21.21 15.89A10 10 0 1 1 8 2.83" />
    </svg>
  )
}

export default ChartPieIcon
