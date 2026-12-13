import type { SVGProps } from 'react'

export interface CheckLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed off on the line: like check, the long stroke is pulled back into the corner as the tick presses down, but
// here it presses all the way down to the line, stopping just short of it; then the stroke is flicked out and the tick kicks up off the line
// and eases to rest.
// The long stroke runs from its tip to the corner, so a negative dash offset pulls it back into the corner.
const css = `
.la-check-line .la-check-line__tick { transform-box: view-box; transform-origin: 9px 15px; }
.la-check-line:hover .la-check-line__tick, .la-check-line.la-on .la-check-line__tick { animation: la-check-line-tick .95s both; }
.la-check-line:hover .la-check-line__long, .la-check-line.la-on .la-check-line__long { animation: la-check-line-flick .95s both; }
@keyframes la-check-line-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  30%, 34% { transform: translate(-.4px, 1.9px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.8px, -1.6px) rotate(-5deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-check-line-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-check-line .la-check-line__tick, .la-check-line .la-check-line__long { animation: none !important; } }
`

export function CheckLineIcon({ size = 24, animate, className, ...props }: CheckLineIconProps) {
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
      className={`la-check-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-check-line__tick">
        <path className="la-check-line__long" pathLength={1} d="M20 4 9 15" />
        <path d="m9 15-5-5" />
      </g>
      <path d="M21 19H3" />
    </svg>
  )
}

export default CheckLineIcon
