import type { SVGProps } from 'react'

export interface CheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked with a flick: the long stroke is pulled back into the corner while the tick presses down, like a pen at the
// bottom of the mark; then it is flicked out fast, the tick kicking up and to the right with the flick, and eases back.
// The path starts at the long stroke's tip, so a negative dash offset pulls that stroke back into the corner.
const css = `
.la-check .la-check__tick { transform-box: view-box; transform-origin: 9px 17px; }
.la-check:hover .la-check__tick, .la-check.la-on .la-check__tick { animation: la-check-tick .9s both; }
.la-check:hover .la-check__mark, .la-check.la-on .la-check__mark { animation: la-check-flick .9s both; }
@keyframes la-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 38% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translate(.8px, -1.6px) rotate(-5deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.6875; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-check .la-check__tick, .la-check .la-check__mark { animation: none !important; } }
`

export function CheckIcon({ size = 24, animate, className, ...props }: CheckIconProps) {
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
      className={`la-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-check__tick">
        <path className="la-check__mark" pathLength={1} d="M20 6 9 17l-5-5" />
      </g>
    </svg>
  )
}

export default CheckIcon
