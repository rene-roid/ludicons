import type { SVGProps } from 'react'

export interface CaptionsOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut off mid-sentence: the slash pulls out, the box heals, and the captions roll again like in captions: the lines
// move up and out and new ones are typed in underneath, word by word; then the slash comes down in the middle of a
// word and the sentence stays broken off. The last lines typed are exactly the pieces Lucide leaves, so nothing has
// to jump at the end.
const css = `
.la-captions-off .la-captions-off__fx-old-a { opacity: 0; }
.la-captions-off .la-captions-off__fx-old-b { opacity: 0; }
.la-captions-off .la-captions-off__fx-w1 { opacity: 0; }
.la-captions-off .la-captions-off__fx-w2 { opacity: 0; }
.la-captions-off .la-captions-off__fx-w3 { opacity: 0; }
.la-captions-off .la-captions-off__fx-w4 { opacity: 0; }
.la-captions-off .la-captions-off__fx-top { opacity: 0; }
.la-captions-off .la-captions-off__fx-side { opacity: 0; }
.la-captions-off:hover .la-captions-off__slash, .la-captions-off.la-on .la-captions-off__slash { animation: la-captions-off-slash 1.1s both; }
.la-captions-off:hover .la-captions-off__box, .la-captions-off.la-on .la-captions-off__box { animation: la-captions-off-jolt 1.1s both; }
.la-captions-off:hover .la-captions-off__text, .la-captions-off.la-on .la-captions-off__text { animation: la-captions-off-text 1.1s steps(1, end) both; }
.la-captions-off:hover .la-captions-off__fx-old-a, .la-captions-off.la-on .la-captions-off__fx-old-a { animation: la-captions-off-olda 1.1s both; }
.la-captions-off:hover .la-captions-off__fx-old-b, .la-captions-off.la-on .la-captions-off__fx-old-b { animation: la-captions-off-oldb 1.1s both; }
.la-captions-off:hover .la-captions-off__roll, .la-captions-off.la-on .la-captions-off__roll { animation: la-captions-off-roll 1.1s both; }
.la-captions-off:hover .la-captions-off__fx-w1, .la-captions-off.la-on .la-captions-off__fx-w1 { animation: la-captions-off-w1 1.1s both; }
.la-captions-off:hover .la-captions-off__fx-w2, .la-captions-off.la-on .la-captions-off__fx-w2 { animation: la-captions-off-w2 1.1s both; }
.la-captions-off:hover .la-captions-off__fx-w3, .la-captions-off.la-on .la-captions-off__fx-w3 { animation: la-captions-off-w3 1.1s both; }
.la-captions-off:hover .la-captions-off__fx-w4, .la-captions-off.la-on .la-captions-off__fx-w4 { animation: la-captions-off-w4 1.1s both; }
.la-captions-off:hover .la-captions-off__fx-top, .la-captions-off.la-on .la-captions-off__fx-top { animation: la-captions-off-top 1.1s steps(1, end) both; }
.la-captions-off:hover .la-captions-off__fx-side, .la-captions-off.la-on .la-captions-off__fx-side { animation: la-captions-off-side 1.1s steps(1, end) both; }
@keyframes la-captions-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  11.82%, 70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.45%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-jolt {
  0%, 75.45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.64% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-captions-off-text {
  0% { opacity: 1; }
  11.82% { opacity: 0; }
  75.45%, 100% { opacity: 1; }
}
@keyframes la-captions-off-olda {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.82% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  20.91%, 100% { opacity: 0; transform: translateY(-3.2px); }
}
@keyframes la-captions-off-oldb {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.64%, 40% { opacity: 1; transform: translateY(-4px); animation-timing-function: ease-in; }
  49.09%, 100% { opacity: 0; transform: translateY(-7.2px); }
}
@keyframes la-captions-off-roll {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.82% { transform: translateY(-4px); animation-timing-function: steps(1, end); }
  75.64%, 100% { transform: none; }
}
@keyframes la-captions-off-w1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  23.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: ease-out; }
  30.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  75.45%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-w2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  32.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: ease-out; }
  38.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.82%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-w3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  51.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: ease-out; }
  57.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  75.45%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-w4 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: ease-out; }
  72.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  74.55%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-captions-off-top {
  0% { opacity: 0; }
  4.55% { opacity: 1; }
  72.27% { opacity: 0; }
}
@keyframes la-captions-off-side {
  0% { opacity: 0; }
  1.82% { opacity: 1; }
  75% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-captions-off .la-captions-off__slash, .la-captions-off .la-captions-off__box, .la-captions-off .la-captions-off__text, .la-captions-off .la-captions-off__fx-old-a, .la-captions-off .la-captions-off__fx-old-b, .la-captions-off .la-captions-off__roll, .la-captions-off .la-captions-off__fx-w1, .la-captions-off .la-captions-off__fx-w2, .la-captions-off .la-captions-off__fx-w3, .la-captions-off .la-captions-off__fx-w4, .la-captions-off .la-captions-off__fx-top, .la-captions-off .la-captions-off__fx-side { animation: none !important; } }
`

export function CaptionsOffIcon({ size = 24, animate, className, ...props }: CaptionsOffIconProps) {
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
      className={`la-captions-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-captions-off__box">
        <path d="M10.5 5H19a2 2 0 0 1 2 2v8.5" />
        <path d="M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2" />
        <path className="la-captions-off__fx-top" d="M5 5h5.5" />
        <path className="la-captions-off__fx-side" d="M21 15.5V17a2 2 0 0 1-2 2" />
        <g className="la-captions-off__text">
          <path d="M17 11h-.5" />
          <path d="M7 11h4" />
          <path d="M7 15h2.5" />
        </g>
        <path className="la-captions-off__fx-old-a" d="M7 11h4M15 11h2" />
        <path className="la-captions-off__fx-old-b" d="M7 15h2.5M13.5 15H17" />
        <g className="la-captions-off__roll">
          <path className="la-captions-off__fx-w1" pathLength={1} d="M7 15h4" />
          <path className="la-captions-off__fx-w2" pathLength={1} d="M15 15h2" />
        </g>
        <path className="la-captions-off__fx-w3" pathLength={1} d="M7 15h2.5" />
        <path className="la-captions-off__fx-w4" pathLength={1} d="M13.5 15H17" />
      </g>
      <path className="la-captions-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CaptionsOffIcon
