import type { SVGProps } from 'react'

export interface Repeat1IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Round again, once: a lap counter. The 1 is wiped off as the two arrows pull back, they chase each other exactly one lap clockwise
// round the track (repeat's run), and as they brake into place the lap is counted: the 1 is written back, flag first and down.
// It is gated off while it is empty, so no cap dot is left. The laps are __fx- copies of the lines.
const css = `
.la-repeat-1__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-repeat-1__head { transform-box: view-box; transform-origin: 0 0; }
.la-repeat-1__head-a { offset-anchor: 21px 6px; offset-rotate: auto; }
.la-repeat-1__head-b { offset-anchor: 3px 18px; offset-rotate: auto 180deg; }
.la-repeat-1__fx-run-a, .la-repeat-1__fx-run-b { opacity: 0; }
.la-repeat-1:hover .la-repeat-1__fit, .la-repeat-1.la-on .la-repeat-1__fit { animation: la-repeat-1-fit 1.15s both; }
.la-repeat-1:hover .la-repeat-1__line-a, .la-repeat-1.la-on .la-repeat-1__line-a { animation: la-repeat-1-line-a 1.15s both; }
.la-repeat-1:hover .la-repeat-1__head-a, .la-repeat-1.la-on .la-repeat-1__head-a { animation: la-repeat-1-head-a 1.15s both; }
.la-repeat-1:hover .la-repeat-1__fx-run-a, .la-repeat-1.la-on .la-repeat-1__fx-run-a { animation: la-repeat-1-run-a 1.15s both; }
.la-repeat-1:hover .la-repeat-1__line-b, .la-repeat-1.la-on .la-repeat-1__line-b { animation: la-repeat-1-line-b 1.15s both; }
.la-repeat-1:hover .la-repeat-1__head-b, .la-repeat-1.la-on .la-repeat-1__head-b { animation: la-repeat-1-head-b 1.15s both; }
.la-repeat-1:hover .la-repeat-1__fx-run-b, .la-repeat-1.la-on .la-repeat-1__fx-run-b { animation: la-repeat-1-run-b 1.15s both; }
.la-repeat-1:hover .la-repeat-1__gate, .la-repeat-1.la-on .la-repeat-1__gate { animation: la-repeat-1-gate 1.15s steps(1, end) both; }
.la-repeat-1:hover .la-repeat-1__one, .la-repeat-1.la-on .la-repeat-1__one { animation: la-repeat-1-count 1.15s both; }
@keyframes la-repeat-1-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 58% { transform: scale(0.8); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-repeat-1-line-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; opacity: 1; animation-timing-function: ease-in-out; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.188; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  84.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-repeat-1-head-a {
  0% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h14'); offset-distance: 21.284px; animation-timing-function: ease-in-out; }
  20% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h14'); offset-distance: 18.284px; animation-timing-function: steps(1, end); }
  20.05% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h11a3 3 0 0 1 3 3v5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 18.284px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h11a3 3 0 0 1 3 3v5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 74.846px; }
}
@keyframes la-repeat-1-run-a {
  0% { opacity: 0; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20.05% { opacity: 1; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { opacity: 1; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; }
}
@keyframes la-repeat-1-line-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; opacity: 1; animation-timing-function: ease-in-out; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.188; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  84.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-repeat-1-head-b {
  0% { offset-path: path('M21 13v1a4 4 0 0 1-4 4H3'); offset-distance: 21.284px; animation-timing-function: ease-in-out; }
  20% { offset-path: path('M21 13v1a4 4 0 0 1-4 4H3'); offset-distance: 18.284px; animation-timing-function: steps(1, end); }
  20.05% { offset-path: path('M21 13v1a4 4 0 0 1-4 4h-11a3 3 0 0 1-3-3v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-14'); offset-distance: 18.284px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { offset-path: path('M21 13v1a4 4 0 0 1-4 4h-11a3 3 0 0 1-3-3v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-14'); offset-distance: 74.846px; }
}
@keyframes la-repeat-1-run-b {
  0% { opacity: 0; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20.05% { opacity: 1; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { opacity: 1; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; }
}
@keyframes la-repeat-1-gate {
  0% { opacity: 1; }
  14% { opacity: 0; }
  68%, 100% { opacity: 1; }
}
@keyframes la-repeat-1-count {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  15%, 66% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-repeat-1 .la-repeat-1__fit, .la-repeat-1 .la-repeat-1__line-a, .la-repeat-1 .la-repeat-1__head-a, .la-repeat-1 .la-repeat-1__fx-run-a, .la-repeat-1 .la-repeat-1__line-b, .la-repeat-1 .la-repeat-1__head-b, .la-repeat-1 .la-repeat-1__fx-run-b, .la-repeat-1 .la-repeat-1__gate, .la-repeat-1 .la-repeat-1__one { animation: none !important; } }
`

export function Repeat1Icon({ size = 24, animate, className, ...props }: Repeat1IconProps) {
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
      className={`la-repeat-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-repeat-1__fit">
        <path className="la-repeat-1__line-a" pathLength={1} d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path className="la-repeat-1__head la-repeat-1__head-a" d="m17 2 4 4-4 4" />
        <path className="la-repeat-1__fx-run-a" d="M3 11v-1a4 4 0 0 1 4-4h11a3 3 0 0 1 3 3v5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14" />
        <path className="la-repeat-1__line-b" pathLength={1} d="M21 13v1a4 4 0 0 1-4 4H3" />
        <path className="la-repeat-1__head la-repeat-1__head-b" d="m7 22-4-4 4-4" />
        <path className="la-repeat-1__fx-run-b" d="M21 13v1a4 4 0 0 1-4 4h-11a3 3 0 0 1-3-3v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-14" />
        <g className="la-repeat-1__gate">
          <path className="la-repeat-1__one" pathLength={1} d="M11 10h1v4" />
        </g>
      </g>
    </svg>
  )
}

export default Repeat1Icon
