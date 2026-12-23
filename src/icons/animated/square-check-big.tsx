import type { SVGProps } from 'react'

export interface SquareCheckBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked with a flick, check's motion with the big tick that breaks out of its box: the long stroke is pulled half way back to its
// corner while the tick presses down, pushing the whole box down with it; then it is flicked out fast through the open
// corner, the box springs free and the tick kicks up and to the right before easing back.
// The path starts at the short stroke's end, so a positive dash offset pulls the long stroke back into the corner.
const css = `
.la-square-check-big .la-square-check-big__tick { transform-box: view-box; transform-origin: 12px 14px; }
.la-square-check-big:hover .la-square-check-big__box, .la-square-check-big.la-on .la-square-check-big__box { animation: la-square-check-big-press .9s both; }
.la-square-check-big:hover .la-square-check-big__tick, .la-square-check-big.la-on .la-square-check-big__tick { animation: la-square-check-big-tick .9s both; }
.la-square-check-big:hover .la-square-check-big__mark, .la-square-check-big.la-on .la-square-check-big__mark { animation: la-square-check-big-flick .9s both; }
@keyframes la-square-check-big-press {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 36% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-square-check-big-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.6px, -.9px) rotate(-5deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-square-check-big-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .46; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-check-big .la-square-check-big__box, .la-square-check-big .la-square-check-big__tick, .la-square-check-big .la-square-check-big__mark { animation: none !important; } }
`

export function SquareCheckBigIcon({ size = 24, animate, className, ...props }: SquareCheckBigIconProps) {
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
      className={`la-square-check-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-check-big__box">
        <path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344" />
        <g className="la-square-check-big__tick">
          <path className="la-square-check-big__mark" pathLength={1} d="m9 11 3 3L22 4" />
        </g>
      </g>
    </svg>
  )
}

export default SquareCheckBigIcon
