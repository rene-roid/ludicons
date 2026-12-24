import type { SVGProps } from 'react'

export interface CirclesSmallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Changing places: the two rings wind back a little, then swing round each other half a turn about the middle of
// the pair; halfway round the one behind comes out in front (the cut moves over to the other ring), and the pair
// brakes into each other's places, the front ring top right and the cut one bottom left as before.
// The pair turns as one; the second half is a stand-in drawn the other way round, handed back to Lucide's at the end.
const css = `
.la-circles-small .la-circles-small__pair { transform-box: view-box; transform-origin: 12px 12px; }
.la-circles-small .la-circles-small__fx-swapped { opacity: 0; }
.la-circles-small:hover .la-circles-small__pair, .la-circles-small.la-on .la-circles-small__pair { animation: la-circles-small-turn 1.3s both; }
.la-circles-small:hover .la-circles-small__rest, .la-circles-small.la-on .la-circles-small__rest { animation: la-circles-small-rest 1.3s both; }
.la-circles-small:hover .la-circles-small__fx-swapped, .la-circles-small.la-on .la-circles-small__fx-swapped { animation: la-circles-small-swapped 1.3s both; }
@keyframes la-circles-small-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  20% { transform: rotate(-25deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  52% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  77% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  90%, 100% { transform: none; }
}
@keyframes la-circles-small-rest {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-circles-small-swapped {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circles-small .la-circles-small__pair, .la-circles-small .la-circles-small__rest, .la-circles-small .la-circles-small__fx-swapped { animation: none !important; } }
`

export function CirclesSmallIcon({ size = 24, animate, className, ...props }: CirclesSmallIconProps) {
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
      className={`la-circles-small${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circles-small__pair">
        <g className="la-circles-small__rest">
          <path d="M13.563 18.896a6 6 0 1 1-8.459-8.459" />
          <circle cx="15" cy="9" r="6" />
        </g>
        {/* the same pair the other way round: turned half a turn, the ring that was behind is whole and in front */}
        <g className="la-circles-small__fx-swapped">
          <path className="la-circles-small__fx-swapped-cut" d="M10.437 5.104a6 6 0 1 1 8.459 8.459" />
          <circle className="la-circles-small__fx-swapped-ring" cx="9" cy="15" r="6" />
        </g>
      </g>
    </svg>
  )
}

export default CirclesSmallIcon
