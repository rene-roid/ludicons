import type { SVGProps } from 'react'

export interface RepeatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Round again: the two arrows pull back along their lines, then chase each other one full lap clockwise round the track, taking
// the corners head first, and brake into place. The track is drawn in while they run so the heads stay in the frame. The laps
// are __fx- copies of the lines (own line, then the whole loop), shown as a dash that travels with each head.
const css = `
.la-repeat__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-repeat__head { transform-box: view-box; transform-origin: 0 0; }
.la-repeat__head-a { offset-anchor: 21px 6px; offset-rotate: auto; }
.la-repeat__head-b { offset-anchor: 3px 18px; offset-rotate: auto 180deg; }
.la-repeat__fx-run-a, .la-repeat__fx-run-b { opacity: 0; }
.la-repeat:hover .la-repeat__fit, .la-repeat.la-on .la-repeat__fit { animation: la-repeat-fit 1.15s both; }
.la-repeat:hover .la-repeat__line-a, .la-repeat.la-on .la-repeat__line-a { animation: la-repeat-line-a 1.15s both; }
.la-repeat:hover .la-repeat__head-a, .la-repeat.la-on .la-repeat__head-a { animation: la-repeat-head-a 1.15s both; }
.la-repeat:hover .la-repeat__fx-run-a, .la-repeat.la-on .la-repeat__fx-run-a { animation: la-repeat-run-a 1.15s both; }
.la-repeat:hover .la-repeat__line-b, .la-repeat.la-on .la-repeat__line-b { animation: la-repeat-line-b 1.15s both; }
.la-repeat:hover .la-repeat__head-b, .la-repeat.la-on .la-repeat__head-b { animation: la-repeat-head-b 1.15s both; }
.la-repeat:hover .la-repeat__fx-run-b, .la-repeat.la-on .la-repeat__fx-run-b { animation: la-repeat-run-b 1.15s both; }
@keyframes la-repeat-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 58% { transform: scale(0.8); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-repeat-line-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; opacity: 1; animation-timing-function: ease-in-out; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.188; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  84.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-repeat-head-a {
  0% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h14'); offset-distance: 21.284px; animation-timing-function: ease-in-out; }
  20% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h14'); offset-distance: 18.284px; animation-timing-function: steps(1, end); }
  20.05% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h11a3 3 0 0 1 3 3v5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 18.284px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { offset-path: path('M3 11v-1a4 4 0 0 1 4-4h11a3 3 0 0 1 3 3v5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 74.846px; }
}
@keyframes la-repeat-run-a {
  0% { opacity: 0; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20.05% { opacity: 1; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { opacity: 1; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; }
}
@keyframes la-repeat-line-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; opacity: 1; animation-timing-function: ease-in-out; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.188; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 0; animation-timing-function: steps(1, end); }
  84.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-repeat-head-b {
  0% { offset-path: path('M21 13v1a4 4 0 0 1-4 4H3'); offset-distance: 21.284px; animation-timing-function: ease-in-out; }
  20% { offset-path: path('M21 13v1a4 4 0 0 1-4 4H3'); offset-distance: 18.284px; animation-timing-function: steps(1, end); }
  20.05% { offset-path: path('M21 13v1a4 4 0 0 1-4 4h-11a3 3 0 0 1-3-3v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-14'); offset-distance: 18.284px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { offset-path: path('M21 13v1a4 4 0 0 1-4 4h-11a3 3 0 0 1-3-3v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-14'); offset-distance: 74.846px; }
}
@keyframes la-repeat-run-b {
  0% { opacity: 0; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20.05% { opacity: 1; stroke-dasharray: 18.284px 200px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84% { opacity: 1; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; stroke-dasharray: 21.284px 200px; stroke-dashoffset: -53.562px; }
}
@media (prefers-reduced-motion: reduce) { .la-repeat .la-repeat__fit, .la-repeat .la-repeat__line-a, .la-repeat .la-repeat__head-a, .la-repeat .la-repeat__fx-run-a, .la-repeat .la-repeat__line-b, .la-repeat .la-repeat__head-b, .la-repeat .la-repeat__fx-run-b { animation: none !important; } }
`

export function RepeatIcon({ size = 24, animate, className, ...props }: RepeatIconProps) {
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
      className={`la-repeat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-repeat__fit">
        <path className="la-repeat__line-a" pathLength={1} d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path className="la-repeat__head la-repeat__head-a" d="m17 2 4 4-4 4" />
        <path className="la-repeat__fx-run-a" d="M3 11v-1a4 4 0 0 1 4-4h11a3 3 0 0 1 3 3v5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14" />
        <path className="la-repeat__line-b" pathLength={1} d="M21 13v1a4 4 0 0 1-4 4H3" />
        <path className="la-repeat__head la-repeat__head-b" d="m7 22-4-4 4-4" />
        <path className="la-repeat__fx-run-b" d="M21 13v1a4 4 0 0 1-4 4h-11a3 3 0 0 1-3-3v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-14" />
      </g>
    </svg>
  )
}

export default RepeatIcon
