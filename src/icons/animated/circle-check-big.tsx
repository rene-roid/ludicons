import type { SVGProps } from 'react'

export interface CircleCheckBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked with a flick, check's motion with the big tick that breaks out of its ring: the long stroke is pulled back into
// the corner while the tick presses down like a pen at the bottom of the mark; then it is flicked out fast through the
// gap in the ring, the tick kicking up and to the right with the flick, and eases back. The ring holds still.
// The path starts at the short stroke's end, so a positive dash offset pulls the long stroke back into the corner.
const css = `
.la-circle-check-big .la-circle-check-big__tick { transform-box: view-box; transform-origin: 12px 14px; }
.la-circle-check-big:hover .la-circle-check-big__tick, .la-circle-check-big.la-on .la-circle-check-big__tick { animation: la-circle-check-big-tick .9s both; }
.la-circle-check-big:hover .la-circle-check-big__mark, .la-circle-check-big.la-on .la-circle-check-big__mark { animation: la-circle-check-big-flick .9s both; }
@keyframes la-circle-check-big-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.6px, -.9px) rotate(-5deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-circle-check-big-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8192; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-check-big .la-circle-check-big__tick, .la-circle-check-big .la-circle-check-big__mark { animation: none !important; } }
`

export function CircleCheckBigIcon({ size = 24, animate, className, ...props }: CircleCheckBigIconProps) {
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
      className={`la-circle-check-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
      <g className="la-circle-check-big__tick">
        <path className="la-circle-check-big__mark" pathLength={1} d="m9 11 3 3L22 4" />
      </g>
    </svg>
  )
}

export default CircleCheckBigIcon
