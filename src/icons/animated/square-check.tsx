import type { SVGProps } from 'react'

export interface SquareCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked with a flick, check's motion inside a box: the long stroke is pulled part way back while the tick presses
// down like a pen at the bottom of the mark, pushing the whole box down with it; then it is flicked out fast, the box is
// let up and the tick kicks up and to the right with the flick before easing back.
// The path starts at the long stroke's tip, so a negative dash offset pulls that stroke back into the corner.
const css = `
.la-square-check .la-square-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-square-check:hover .la-square-check__box, .la-square-check.la-on .la-square-check__box { animation: la-square-check-press .9s both; }
.la-square-check:hover .la-square-check__tick, .la-square-check.la-on .la-square-check__tick { animation: la-square-check-tick .9s both; }
.la-square-check:hover .la-square-check__mark, .la-square-check.la-on .la-square-check__mark { animation: la-square-check-flick .9s both; }
@keyframes la-square-check-press {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 36% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-square-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: translate(-.3px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-square-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-check .la-square-check__box, .la-square-check .la-square-check__tick, .la-square-check .la-square-check__mark { animation: none !important; } }
`

export function SquareCheckIcon({ size = 24, animate, className, ...props }: SquareCheckIconProps) {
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
      className={`la-square-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-check__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <g className="la-square-check__tick">
          <path className="la-square-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
      </g>
    </svg>
  )
}

export default SquareCheckIcon
