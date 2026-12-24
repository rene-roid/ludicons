import type { SVGProps } from 'react'

export interface CheckLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed off, with a flourish like check: over the line, the long stroke is drawn back down into the corner, then
// flicked out hard, so hard that sparks fly off it on both sides.
const css = `
.la-check-line .la-check-line__fx-spark { opacity: 0; }
.la-check-line .la-check-line__tick { transform-box: view-box; transform-origin: 9px 15px; }
.la-check-line:hover .la-check-line__tick, .la-check-line.la-on .la-check-line__tick { animation: la-check-line-tick 0.95s both; }
.la-check-line:hover .la-check-line__long, .la-check-line.la-on .la-check-line__long { animation: la-check-line-long 0.95s both; }
.la-check-line:hover .la-check-line__fx-spark, .la-check-line.la-on .la-check-line__fx-spark { animation: la-check-line-spark 0.95s both; }
@keyframes la-check-line-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28.42%, 32.63% { transform: translate(-.4px, 1.9px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26% { transform: translate(.8px, -1.6px) rotate(-5deg); animation-timing-function: ease-in-out; }
  83.16%, 100% { transform: none; }
}
@keyframes la-check-line-long {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  28.42%, 32.63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.26%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-line-spark {
  0% { opacity: 0; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40.53% { opacity: 1; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  50% { opacity: 1; stroke-dasharray: .62 3; stroke-dashoffset: -.1; animation-timing-function: cubic-bezier(.3, 0, .7, .6); }
  68.95% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  69.16%, 100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-check-line .la-check-line__tick, .la-check-line .la-check-line__long, .la-check-line .la-check-line__fx-spark { animation: none !important; } }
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
      <g strokeWidth="1.8">
        <path className="la-check-line__fx-spark" pathLength={1} d="M10.39 7.31L6.95 6.26" />
        <path className="la-check-line__fx-spark" pathLength={1} d="M11.49 5.49L8.94 2.94" />
        <path className="la-check-line__fx-spark" pathLength={1} d="M18.85 9.74L22.13 10.62" />
        <path className="la-check-line__fx-spark" pathLength={1} d="M17.82 11.6L20.3 13.92" />
      </g>
    </svg>
  )
}

export default CheckLineIcon
