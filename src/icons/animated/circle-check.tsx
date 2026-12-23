import type { SVGProps } from 'react'

export interface CircleCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked with a flick, check's motion inside its ring: the long stroke draws part way back toward the corner while the
// tick leans down like a pen and presses the whole badge down a pixel; then it is flicked out fast, the badge coming up
// with it and the tick kicking up and to the right, hanging there a moment before it eases back.
// The path starts at the long stroke's tip, so a negative dash offset pulls that stroke back into the corner.
const css = `
.la-circle-check .la-circle-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-circle-check:hover .la-circle-check__badge, .la-circle-check.la-on .la-circle-check__badge { animation: la-circle-check-press .9s both; }
.la-circle-check:hover .la-circle-check__tick, .la-circle-check.la-on .la-circle-check__tick { animation: la-circle-check-tick .9s both; }
.la-circle-check:hover .la-circle-check__mark, .la-circle-check.la-on .la-circle-check__mark { animation: la-circle-check-flick .9s both; }
@keyframes la-circle-check-press {
  0%, 20% { transform: none; }
  23%, 36% { transform: translateY(1px); }
  39%, 100% { transform: none; }
}
@keyframes la-circle-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 36% { transform: translate(-.4px, 1.3px) rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 60% { transform: translate(1px, -1.4px) rotate(-8deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-circle-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-check .la-circle-check__badge, .la-circle-check .la-circle-check__tick, .la-circle-check .la-circle-check__mark { animation: none !important; } }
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
      <g className="la-circle-check__badge">
        <circle cx="12" cy="12" r="10" />
        <g className="la-circle-check__tick">
          <path className="la-circle-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
      </g>
    </svg>
  )
}

export default CircleCheckIcon
