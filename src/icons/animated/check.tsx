import type { SVGProps } from 'react'

export interface CheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Done, with a flourish: the long stroke is drawn back down into the corner, then flicked out hard, so hard that
// sparks fly off it on both sides.
const css = `
.la-check .la-check__fx-spark { opacity: 0; }
.la-check .la-check__tick { transform-box: view-box; transform-origin: 9px 17px; }
.la-check:hover .la-check__tick, .la-check.la-on .la-check__tick { animation: la-check-tick 0.9s both; }
.la-check:hover .la-check__mark, .la-check.la-on .la-check__mark { animation: la-check-mark 0.9s both; }
.la-check:hover .la-check__fx-spark, .la-check.la-on .la-check__fx-spark { animation: la-check-spark 0.9s both; }
@keyframes la-check-tick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34.44% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.78% { transform: translate(.8px, -1.6px) rotate(-5deg); animation-timing-function: ease-in-out; }
  87.78%, 100% { transform: none; }
}
@keyframes la-check-mark {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34.44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.46; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.78%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-spark {
  0% { opacity: 0; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  42.78% { opacity: 1; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52.78% { opacity: 1; stroke-dasharray: .62 3; stroke-dashoffset: -.1; animation-timing-function: cubic-bezier(.3, 0, .7, .6); }
  72.78% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  73%, 100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-check .la-check__tick, .la-check .la-check__mark, .la-check .la-check__fx-spark { animation: none !important; } }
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
      <g strokeWidth="1.8">
        <path className="la-check__fx-spark" pathLength={1} d="M10.39 9.31L6.76 8.2" />
        <path className="la-check__fx-spark" pathLength={1} d="M11.49 7.49L8.8 4.8" />
        <path className="la-check__fx-spark" pathLength={1} d="M13.31 6.39L12.2 2.76" />
        <path className="la-check__fx-spark" pathLength={1} d="M18.81 11.89L22.44 13" />
        <path className="la-check__fx-spark" pathLength={1} d="M17.71 13.71L20.4 16.4" />
        <path className="la-check__fx-spark" pathLength={1} d="M15.89 14.81L17 18.44" />
      </g>
    </svg>
  )
}

export default CheckIcon
