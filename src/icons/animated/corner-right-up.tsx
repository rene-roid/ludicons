import type { SVGProps } from 'react'

export interface CornerRightUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Round the bend: the arrowhead backs up along its own pipe, round the corner, until it is a short arrow pointing right;
// then it shoots right, turns the corner upwards and runs on past the end with its tail pulled after it, and eases home.
const css = `
.la-corner-right-up .la-corner-right-up__fx-head { offset-path: path('M4 20h7a4 4 0 0 0 4-4V1'); offset-anchor: 0 0; offset-rotate: 0deg; offset-distance: 25.283px; transform-box: view-box; transform-origin: 0 0; opacity: 0; }
.la-corner-right-up .la-corner-right-up__fx-line { opacity: 0; }
.la-corner-right-up:hover .la-corner-right-up__arrow, .la-corner-right-up.la-on .la-corner-right-up__arrow { animation: la-corner-right-up-swap 1.1s steps(1, end) both; }
.la-corner-right-up:hover .la-corner-right-up__fx-head, .la-corner-right-up.la-on .la-corner-right-up__fx-head { animation: la-corner-right-up-show 1.1s steps(1, end) both, la-corner-right-up-ride 1.1s both, la-corner-right-up-turn 1.1s linear both, la-corner-right-up-arms 1.1s linear both; }
.la-corner-right-up:hover .la-corner-right-up__fx-line, .la-corner-right-up.la-on .la-corner-right-up__fx-line { animation: la-corner-right-up-show 1.1s steps(1, end) both, la-corner-right-up-trail 1.1s both; }
@keyframes la-corner-right-up-swap {
  0% { opacity: 1; }
  1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-corner-right-up-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-corner-right-up-ride {
  0% { offset-distance: 25.283px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 41% { offset-distance: 7px; animation-timing-function: cubic-bezier(.5, 0, .45, 1); }
  69%, 79% { offset-distance: 27.28px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { offset-distance: 25.283px; }
}
@keyframes la-corner-right-up-trail {
  0% { stroke-dasharray: 25.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 41% { stroke-dasharray: 7 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .45, 1); }
  69%, 79% { stroke-dasharray: 23.28 60; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { stroke-dasharray: 25.28 60; stroke-dashoffset: 0; }
}
@keyframes la-corner-right-up-turn {
  0%, 12.8% { transform: rotate(-90deg); }
  14.8% { transform: rotate(-76.18deg); }
  17.03% { transform: rotate(-42.97deg); }
  20.41% { transform: rotate(-11.14deg); }
  32%, 41% { transform: rotate(0deg); }
  48.33% { transform: rotate(-11.14deg); }
  50.85% { transform: rotate(-42.97deg); }
  52.72% { transform: rotate(-76.18deg); }
  54.58%, 100% { transform: rotate(-90deg); }
}
@keyframes la-corner-right-up-arms {
  0%, 14.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
  18.17%, 49.47% { stroke-dasharray: 0.6 2; stroke-dashoffset: -0.2; }
  52.37%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-corner-right-up .la-corner-right-up__arrow, .la-corner-right-up .la-corner-right-up__fx-head, .la-corner-right-up .la-corner-right-up__fx-line { animation: none !important; } }
`

export function CornerRightUpIcon({ size = 24, animate, className, ...props }: CornerRightUpIconProps) {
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
      className={`la-corner-right-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-corner-right-up__arrow">
        <path d="m10 9 5-5 5 5" />
        <path d="M4 20h7a4 4 0 0 0 4-4V4" />
      </g>
      <path className="la-corner-right-up__fx-line" d="M4 20h7a4 4 0 0 0 4-4V1" />
      <path className="la-corner-right-up__fx-head" pathLength={1} d="M-5-5 0 0-5 5" />
    </svg>
  )
}

export default CornerRightUpIcon
