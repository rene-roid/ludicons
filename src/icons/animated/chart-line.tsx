import type { SVGProps } from 'react'

export interface ChartLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The price slips, then rallies: the line's last leg sags slowly down about its low point as the value falls, sinks
// a little more, then rips back up to its high.
// The line is swapped for two stand-ins split at the low point (14,14), so only the last leg turns.
const css = `
.la-chart-line__fx-leg, .la-chart-line__fx-rest { opacity: 0; }
.la-chart-line__fx-leg { transform-box: view-box; transform-origin: 14px 14px; }
.la-chart-line:hover .la-chart-line__real, .la-chart-line.la-on .la-chart-line__real { animation: la-chart-line-off .95s both; }
.la-chart-line:hover .la-chart-line__fx-rest, .la-chart-line.la-on .la-chart-line__fx-rest { animation: la-chart-line-on .95s both; }
.la-chart-line:hover .la-chart-line__fx-leg, .la-chart-line.la-on .la-chart-line__fx-leg { animation: la-chart-line-swing .95s both, la-chart-line-on .95s both; }
@keyframes la-chart-line-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-line-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-line-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  40% { transform: rotate(58deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(64deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-line .la-chart-line__real, .la-chart-line .la-chart-line__fx-leg, .la-chart-line .la-chart-line__fx-rest { animation: none !important; } }
`

export function ChartLineIcon({ size = 24, animate, className, ...props }: ChartLineIconProps) {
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
      className={`la-chart-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-line__real" d="m19 9-5 5-4-4-3 3" />
      <path className="la-chart-line__fx-rest" d="M14 14l-4-4-3 3" />
      <path className="la-chart-line__fx-leg" d="M14 14l5-5" />
    </svg>
  )
}

export default ChartLineIcon
