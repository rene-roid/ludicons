import type { SVGProps } from 'react'

export interface CheckCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent, and seen: both long strokes are drawn back down into their corners, then flicked out hard one after the
// other, the first with sparks flying off its left side, the second with sparks flying off its right.
const css = `
.la-check-check .la-check-check__fx-spark-a, .la-check-check .la-check-check__fx-spark-b { opacity: 0; }
.la-check-check .la-check-check__tick-a { transform-box: view-box; transform-origin: 7px 17px; }
.la-check-check .la-check-check__tick-b { transform-box: view-box; transform-origin: 14.5px 17.5px; }
.la-check-check:hover .la-check-check__tick-a, .la-check-check.la-on .la-check-check__tick-a { animation: la-check-check-tick-a 1.1s both; }
.la-check-check:hover .la-check-check__mark-a, .la-check-check.la-on .la-check-check__mark-a { animation: la-check-check-mark-a 1.1s both; }
.la-check-check:hover .la-check-check__tick-b, .la-check-check.la-on .la-check-check__tick-b { animation: la-check-check-tick-b 1.1s both; }
.la-check-check:hover .la-check-check__mark-b, .la-check-check.la-on .la-check-check__mark-b { animation: la-check-check-mark-b 1.1s both; }
.la-check-check:hover .la-check-check__fx-spark-a, .la-check-check.la-on .la-check-check__fx-spark-a { animation: la-check-check-spark-a 1.1s both; }
.la-check-check:hover .la-check-check__fx-spark-b, .la-check-check.la-on .la-check-check__fx-spark-b { animation: la-check-check-spark-b 1.1s both; }
@keyframes la-check-check-tick-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24.55%, 28.18% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.09% { transform: translate(.5px, -1px) rotate(-4deg); animation-timing-function: ease-in-out; }
  71.82%, 100% { transform: none; }
}
@keyframes la-check-check-mark-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  24.55%, 28.18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.46; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.09%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-check-tick-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24.55%, 45.45% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.36% { transform: translateY(-1px) rotate(-4deg); animation-timing-function: ease-in-out; }
  82.18%, 100% { transform: none; }
}
@keyframes la-check-check-mark-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  24.55%, 45.45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.36%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-check-spark-a {
  0% { opacity: 0; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  43.18% { opacity: 1; stroke-dasharray: .62 3; stroke-dashoffset: -.1; animation-timing-function: cubic-bezier(.3, 0, .7, .6); }
  59.55% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  59.73%, 100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.9; }
}
@keyframes la-check-check-spark-b {
  0% { opacity: 0; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52.27% { opacity: 1; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  60.45% { opacity: 1; stroke-dasharray: .62 3; stroke-dashoffset: -.1; animation-timing-function: cubic-bezier(.3, 0, .7, .6); }
  76.82% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-check-check .la-check-check__tick-a, .la-check-check .la-check-check__mark-a, .la-check-check .la-check-check__tick-b, .la-check-check .la-check-check__mark-b, .la-check-check .la-check-check__fx-spark-a, .la-check-check .la-check-check__fx-spark-b { animation: none !important; } }
`

export function CheckCheckIcon({ size = 24, animate, className, ...props }: CheckCheckIconProps) {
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
      className={`la-check-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-check-check__tick-a">
        <path className="la-check-check__mark-a" pathLength={1} d="M18 6 7 17l-5-5" />
      </g>
      <g className="la-check-check__tick-b">
        <path className="la-check-check__mark-b" pathLength={1} d="m22 10-7.5 7.5L13 16" />
      </g>
      <g strokeWidth="1.8">
        <path className="la-check-check__fx-spark-a" pathLength={1} d="M8.39 9.31L4.76 8.2" />
        <path className="la-check-check__fx-spark-a" pathLength={1} d="M9.49 7.49L6.8 4.8" />
        <path className="la-check-check__fx-spark-a" pathLength={1} d="M11.31 6.39L10.2 2.76" />
      </g>
      <g strokeWidth="1.8">
        <path className="la-check-check__fx-spark-b" pathLength={1} d="M20.66 14.54L22.86 15.21" />
        <path className="la-check-check__fx-spark-b" pathLength={1} d="M19.86 15.86L21.49 17.49" />
        <path className="la-check-check__fx-spark-b" pathLength={1} d="M18.54 16.66L19.21 18.86" />
      </g>
    </svg>
  )
}

export default CheckCheckIcon
