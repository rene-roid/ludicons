import type { SVGProps } from 'react'

export interface CircleCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked with a flick, check's motion inside its ring: the long stroke is pulled back into the corner while the tick
// presses down like a pen at the bottom of the mark; then it is flicked out fast, the tick kicking up and to the right
// with the flick, and eases back. The ring is the frame of the badge and holds still.
// The path starts at the long stroke's tip, so a negative dash offset pulls that stroke back into the corner.
const css = `
.la-circle-check .la-circle-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-circle-check:hover .la-circle-check__tick, .la-circle-check.la-on .la-circle-check__tick { animation: la-circle-check-tick .9s both; }
.la-circle-check:hover .la-circle-check__mark, .la-circle-check.la-on .la-circle-check__mark { animation: la-circle-check-flick .9s both; }
@keyframes la-circle-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: translate(-.3px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-circle-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.6875; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-check .la-circle-check__tick, .la-circle-check .la-circle-check__mark { animation: none !important; } }
`

export function CircleCheckIcon({ size = 24, animate, className, ...props }: CircleCheckIconProps) {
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
      className={`la-circle-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-check__tick">
        <path className="la-circle-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
      </g>
    </svg>
  )
}

export default CircleCheckIcon
