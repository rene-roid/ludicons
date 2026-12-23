import type { SVGProps } from 'react'

export interface CircleCheckBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked with a flick, check's motion with the big tick that breaks out of its ring: the long stroke draws part way back
// toward the corner while the tick leans down like a pen and presses the whole badge down a pixel; then it is flicked out
// fast through the gap in the ring, the badge coming up with it, and the tick hangs there a moment before it eases back.
// The path starts at the short stroke's end, so a positive dash offset pulls the long stroke back into the corner.
const css = `
.la-circle-check-big .la-circle-check-big__tick { transform-box: view-box; transform-origin: 12px 14px; }
.la-circle-check-big:hover .la-circle-check-big__badge, .la-circle-check-big.la-on .la-circle-check-big__badge { animation: la-circle-check-big-press .9s both; }
.la-circle-check-big:hover .la-circle-check-big__tick, .la-circle-check-big.la-on .la-circle-check-big__tick { animation: la-circle-check-big-tick .9s both; }
.la-circle-check-big:hover .la-circle-check-big__mark, .la-circle-check-big.la-on .la-circle-check-big__mark { animation: la-circle-check-big-flick .9s both; }
@keyframes la-circle-check-big-press {
  0%, 20% { transform: none; }
  23%, 36% { transform: translateY(1px); }
  39%, 100% { transform: none; }
}
@keyframes la-circle-check-big-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 36% { transform: translate(-.5px, 1.4px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 60% { transform: translate(.6px, -.9px) rotate(-5deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-circle-check-big-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-check-big .la-circle-check-big__badge, .la-circle-check-big .la-circle-check-big__tick, .la-circle-check-big .la-circle-check-big__mark { animation: none !important; } }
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
      <g className="la-circle-check-big__badge">
        <path d="M21.801 10A10 10 0 1 1 17 3.335" />
        <g className="la-circle-check-big__tick">
          <path className="la-circle-check-big__mark" pathLength={1} d="m9 11 3 3L22 4" />
        </g>
      </g>
    </svg>
  )
}

export default CircleCheckBigIcon
