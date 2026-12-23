import type { SVGProps } from 'react'

export interface Repeat2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reposted: the two arrows pull back down their sides, then chase each other one full lap clockwise round the square, turning the
// corners head first, and brake into each other's wake at home. The laps are __fx- copies of the lines.
const css = `
.la-repeat-2__head { transform-box: view-box; transform-origin: 0 0; }
.la-repeat-2__head-a { offset-anchor: 5px 6px; offset-rotate: auto 90deg; }
.la-repeat-2__head-b { offset-anchor: 19px 18px; offset-rotate: auto -90deg; }
.la-repeat-2__fx-run-a, .la-repeat-2__fx-run-b { opacity: 0; }
.la-repeat-2:hover .la-repeat-2__line-a, .la-repeat-2.la-on .la-repeat-2__line-a { animation: la-repeat-2-line-a 1.15s both; }
.la-repeat-2:hover .la-repeat-2__head-a, .la-repeat-2.la-on .la-repeat-2__head-a { animation: la-repeat-2-head-a 1.15s both; }
.la-repeat-2:hover .la-repeat-2__fx-run-a, .la-repeat-2.la-on .la-repeat-2__fx-run-a { animation: la-repeat-2-run-a 1.15s both; }
.la-repeat-2:hover .la-repeat-2__line-b, .la-repeat-2.la-on .la-repeat-2__line-b { animation: la-repeat-2-line-b 1.15s both; }
.la-repeat-2:hover .la-repeat-2__head-b, .la-repeat-2.la-on .la-repeat-2__head-b { animation: la-repeat-2-head-b 1.15s both; }
.la-repeat-2:hover .la-repeat-2__fx-run-b, .la-repeat-2.la-on .la-repeat-2__fx-run-b { animation: la-repeat-2-run-b 1.15s both; }
@keyframes la-repeat-2-line-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; opacity: 1; animation-timing-function: ease-in-out; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.256; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  84.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-repeat-2-head-a {
  0% { offset-path: path('M13 18H7a2 2 0 0 1-2-2V6'); offset-distance: 19.142px; animation-timing-function: ease-in-out; }
  20% { offset-path: path('M13 18H7a2 2 0 0 1-2-2V6'); offset-distance: 15.142px; animation-timing-function: steps(1, end); }
  20.05% { offset-path: path('M13 18H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6'); offset-distance: 15.142px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { offset-path: path('M13 18H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6'); offset-distance: 67.708px; }
}
@keyframes la-repeat-2-run-a {
  0% { opacity: 0; stroke-dasharray: 15.142px 200px; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20.05% { opacity: 1; stroke-dasharray: 15.142px 200px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { opacity: 1; stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.566px; animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.566px; }
}
@keyframes la-repeat-2-line-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; opacity: 1; animation-timing-function: ease-in-out; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.256; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  84.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-repeat-2-head-b {
  0% { offset-path: path('M11 6h6a2 2 0 0 1 2 2v10'); offset-distance: 19.142px; animation-timing-function: ease-in-out; }
  20% { offset-path: path('M11 6h6a2 2 0 0 1 2 2v10'); offset-distance: 15.142px; animation-timing-function: steps(1, end); }
  20.05% { offset-path: path('M11 6h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10'); offset-distance: 15.142px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { offset-path: path('M11 6h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10'); offset-distance: 67.708px; }
}
@keyframes la-repeat-2-run-b {
  0% { opacity: 0; stroke-dasharray: 15.142px 200px; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20.05% { opacity: 1; stroke-dasharray: 15.142px 200px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { opacity: 1; stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.566px; animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.566px; }
}
@media (prefers-reduced-motion: reduce) { .la-repeat-2 .la-repeat-2__line-a, .la-repeat-2 .la-repeat-2__head-a, .la-repeat-2 .la-repeat-2__fx-run-a, .la-repeat-2 .la-repeat-2__line-b, .la-repeat-2 .la-repeat-2__head-b, .la-repeat-2 .la-repeat-2__fx-run-b { animation: none !important; } }
`

export function Repeat2Icon({ size = 24, animate, className, ...props }: Repeat2IconProps) {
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
      className={`la-repeat-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-repeat-2__line-a" pathLength={1} d="M13 18H7a2 2 0 0 1-2-2V6" />
      <path className="la-repeat-2__head la-repeat-2__head-a" d="m2 9 3-3 3 3" />
      <path className="la-repeat-2__fx-run-a" d="M13 18H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path className="la-repeat-2__line-b" pathLength={1} d="M11 6h6a2 2 0 0 1 2 2v10" />
      <path className="la-repeat-2__head la-repeat-2__head-b" d="m22 15-3 3-3-3" />
      <path className="la-repeat-2__fx-run-b" d="M11 6h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10" />
    </svg>
  )
}

export default Repeat2Icon
