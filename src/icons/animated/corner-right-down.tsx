import type { SVGProps } from 'react'

export interface CornerRightDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Round the bend: the arrowhead backs up along its own pipe, round the corner, until it is a short arrow pointing right;
// then it shoots right, turns the corner downwards and runs on past the end with its tail pulled after it, and eases home.
const css = `
.la-corner-right-down .la-corner-right-down__fx-head { offset-path: path('M4 4h7a4 4 0 0 1 4 4v15'); offset-anchor: 0 0; offset-rotate: 0deg; offset-distance: 25.283px; transform-box: view-box; transform-origin: 0 0; opacity: 0; }
.la-corner-right-down .la-corner-right-down__fx-line { opacity: 0; }
.la-corner-right-down:hover .la-corner-right-down__arrow, .la-corner-right-down.la-on .la-corner-right-down__arrow { animation: la-corner-right-down-swap 1.1s steps(1, end) both; }
.la-corner-right-down:hover .la-corner-right-down__fx-head, .la-corner-right-down.la-on .la-corner-right-down__fx-head { animation: la-corner-right-down-show 1.1s steps(1, end) both, la-corner-right-down-ride 1.1s both, la-corner-right-down-turn 1.1s linear both, la-corner-right-down-arms 1.1s linear both; }
.la-corner-right-down:hover .la-corner-right-down__fx-line, .la-corner-right-down.la-on .la-corner-right-down__fx-line { animation: la-corner-right-down-show 1.1s steps(1, end) both, la-corner-right-down-trail 1.1s both; }
@keyframes la-corner-right-down-swap {
  0% { opacity: 1; }
  1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-corner-right-down-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-corner-right-down-ride {
  0% { offset-distance: 25.283px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 41% { offset-distance: 7px; animation-timing-function: cubic-bezier(.5, 0, .45, 1); }
  69%, 79% { offset-distance: 27.28px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { offset-distance: 25.283px; }
}
@keyframes la-corner-right-down-trail {
  0% { stroke-dasharray: 25.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 41% { stroke-dasharray: 7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .45, 1); }
  69%, 79% { stroke-dasharray: 23.28 60; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { stroke-dasharray: 25.28 60; stroke-dashoffset: 0; }
}
@keyframes la-corner-right-down-turn {
  0%, 12.8% { transform: rotate(90deg); }
  14.8% { transform: rotate(76.18deg); }
  17.03% { transform: rotate(42.97deg); }
  20.41% { transform: rotate(11.14deg); }
  32%, 41% { transform: rotate(0deg); }
  48.33% { transform: rotate(11.14deg); }
  50.85% { transform: rotate(42.97deg); }
  52.72% { transform: rotate(76.18deg); }
  54.58%, 100% { transform: rotate(90deg); }
}
@keyframes la-corner-right-down-arms {
  0%, 14.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  18.17%, 49.47% { stroke-dasharray: 0.6 2; stroke-dashoffset: -0.2; }
  52.37%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-corner-right-down .la-corner-right-down__arrow, .la-corner-right-down .la-corner-right-down__fx-head, .la-corner-right-down .la-corner-right-down__fx-line { animation: none !important; } }
`

export function CornerRightDownIcon({ size = 24, animate, className, ...props }: CornerRightDownIconProps) {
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
      className={`la-corner-right-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-corner-right-down__arrow">
        <path d="m10 15 5 5 5-5" />
        <path d="M4 4h7a4 4 0 0 1 4 4v12" />
      </g>
      <path className="la-corner-right-down__fx-line" d="M4 4h7a4 4 0 0 1 4 4v15" />
      <path className="la-corner-right-down__fx-head" pathLength={1} d="M-5-5 0 0-5 5" />
    </svg>
  )
}

export default CornerRightDownIcon
