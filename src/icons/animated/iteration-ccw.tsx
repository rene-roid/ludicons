import type { SVGProps } from 'react'

export interface IterationCcwIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more lap: the arrow is pulled back round its loop like a toy car, waits a beat, then is let go and runs the whole lap
// anticlockwise and out along the ground, laying its line behind it. The loop is drawn in while the head is on it, so the head stays in the frame.
const css = `
.la-iteration-ccw__fig { transform-box: view-box; transform-origin: 12px 18px; }
.la-iteration-ccw__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 20px 18px; offset-rotate: auto; }
.la-iteration-ccw:hover .la-iteration-ccw__fig, .la-iteration-ccw.la-on .la-iteration-ccw__fig { animation: la-iteration-ccw-fit 1.15s both; }
.la-iteration-ccw:hover .la-iteration-ccw__line, .la-iteration-ccw.la-on .la-iteration-ccw__line { animation: la-iteration-ccw-line 1.15s both; }
.la-iteration-ccw:hover .la-iteration-ccw__head, .la-iteration-ccw.la-on .la-iteration-ccw__head { animation: la-iteration-ccw-run 1.15s both; }
@keyframes la-iteration-ccw-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 62% { transform: scale(.82); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-iteration-ccw-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: ease-in-out; }
  29%, 32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.727; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: steps(1, end); }
  84.1%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-iteration-ccw-run {
  0% { offset-path: path('M20 10a8 8 0 1 0-8 8h8'); offset-distance: 100%; animation-timing-function: ease-in-out; }
  29%, 32% { offset-path: path('M20 10a8 8 0 1 0-8 8h8'); offset-distance: 32%; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { offset-path: path('M20 10a8 8 0 1 0-8 8h8'); offset-distance: 100%; }
}
@media (prefers-reduced-motion: reduce) { .la-iteration-ccw .la-iteration-ccw__fig, .la-iteration-ccw .la-iteration-ccw__line, .la-iteration-ccw .la-iteration-ccw__head { animation: none !important; } }
`

export function IterationCcwIcon({ size = 24, animate, className, ...props }: IterationCcwIconProps) {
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
      className={`la-iteration-ccw${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-iteration-ccw__fig">
        <path className="la-iteration-ccw__line" pathLength={1} d="M20 10a8 8 0 1 0-8 8h8" />
        <path className="la-iteration-ccw__head" d="m16 14 4 4-4 4" />
      </g>
    </svg>
  )
}

export default IterationCcwIcon
