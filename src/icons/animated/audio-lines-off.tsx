import type { SVGProps } from 'react'

export interface AudioLinesOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulling the plug: the slash lifts off to its corner and, as it clears each cut bar, the bar heals
// whole. The music plays: the bars hush to stubs and the beat kicks them back past their height in a
// shockwave from the tallest bar. Then the slash slices back down through them and each bar is cut the
// moment it passes, shuddering dead. The cut bars are __fx full-bar stand-ins while they are whole.
const css = `
.la-audio-lines-off .la-audio-lines-off__bar-2 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-off:hover .la-audio-lines-off__bar-2, .la-audio-lines-off.la-on .la-audio-lines-off__bar-2 { animation: la-audio-lines-off-bar-2 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__bar-6 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-off:hover .la-audio-lines-off__bar-6, .la-audio-lines-off.la-on .la-audio-lines-off__bar-6 { animation: la-audio-lines-off-bar-6 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__bar-22 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-off:hover .la-audio-lines-off__bar-22, .la-audio-lines-off.la-on .la-audio-lines-off__bar-22 { animation: la-audio-lines-off-bar-22 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__fx-bar-10 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-audio-lines-off:hover .la-audio-lines-off__fx-bar-10, .la-audio-lines-off.la-on .la-audio-lines-off__fx-bar-10 { animation: la-audio-lines-off-fx-bar-10 1.25s both, la-audio-lines-off-fx-bar-10-on 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__cut-10 { transform-box: view-box; transform-origin: 10px 12px; }
.la-audio-lines-off:hover .la-audio-lines-off__cut-10, .la-audio-lines-off.la-on .la-audio-lines-off__cut-10 { animation: la-audio-lines-off-cut-10 1.25s both, la-audio-lines-off-cut-10-on 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__fx-bar-14 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-audio-lines-off:hover .la-audio-lines-off__fx-bar-14, .la-audio-lines-off.la-on .la-audio-lines-off__fx-bar-14 { animation: la-audio-lines-off-fx-bar-14 1.25s both, la-audio-lines-off-fx-bar-14-on 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__cut-14 { transform-box: view-box; transform-origin: 14px 11.5px; }
.la-audio-lines-off:hover .la-audio-lines-off__cut-14, .la-audio-lines-off.la-on .la-audio-lines-off__cut-14 { animation: la-audio-lines-off-cut-14 1.25s both, la-audio-lines-off-cut-14-on 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__fx-bar-18 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-audio-lines-off:hover .la-audio-lines-off__fx-bar-18, .la-audio-lines-off.la-on .la-audio-lines-off__fx-bar-18 { animation: la-audio-lines-off-fx-bar-18 1.25s both, la-audio-lines-off-fx-bar-18-on 1.25s both; }
.la-audio-lines-off .la-audio-lines-off__cut-18 { transform-box: view-box; transform-origin: 18px 11.5px; }
.la-audio-lines-off:hover .la-audio-lines-off__cut-18, .la-audio-lines-off.la-on .la-audio-lines-off__cut-18 { animation: la-audio-lines-off-cut-18 1.25s both, la-audio-lines-off-cut-18-on 1.25s both; }
.la-audio-lines-off:hover .la-audio-lines-off__slash, .la-audio-lines-off.la-on .la-audio-lines-off__slash { animation: la-audio-lines-off-slash 1.25s both; }
@keyframes la-audio-lines-off-bar-2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  28% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  32% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  47.2% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  53.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  59.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  64% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  68% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.78); animation-timing-function: ease-in-out; }
  74.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  80.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.98); animation-timing-function: ease-in-out; }
  86.4%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-off-bar-6 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  16.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  24.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  28.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  44% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  50.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  65.92% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  69.92% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.78); animation-timing-function: ease-in-out; }
  76.32% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  82.72% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.98); animation-timing-function: ease-in-out; }
  88.32%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-off-bar-22 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  23.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  31.2% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  35.2% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  50.4% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  56.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  62.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  73.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  77.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.78); animation-timing-function: ease-in-out; }
  84% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  90.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.98); animation-timing-function: ease-in-out; }
  96%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-off-fx-bar-10 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  13.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  21.6% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  25.6% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  40.8% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  47.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  52.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  67.84%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-off-fx-bar-10-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; animation-timing-function: steps(1, end); }
  67.84% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-off-cut-10 {
  0%, 67.76% { transform: none; }
  67.84% { transform: none; animation-timing-function: ease-out; }
  71.84% { transform: scaleY(.78); animation-timing-function: ease-in-out; }
  78.24% { transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  84.64% { transform: scaleY(.98); animation-timing-function: ease-in-out; }
  90.24%, 100% { transform: none; }
}
@keyframes la-audio-lines-off-cut-10-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.8% { opacity: 0; animation-timing-function: steps(1, end); }
  67.84% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-off-fx-bar-14 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  16.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  24.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  28.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  44% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  50.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  69.76%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-off-fx-bar-14-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.8% { opacity: 1; animation-timing-function: steps(1, end); }
  69.76% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-off-cut-14 {
  0%, 69.68% { transform: none; }
  69.76% { transform: none; animation-timing-function: ease-out; }
  73.76% { transform: scaleY(.78); animation-timing-function: ease-in-out; }
  80.16% { transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  86.56% { transform: scaleY(.98); animation-timing-function: ease-in-out; }
  92.16%, 100% { transform: none; }
}
@keyframes la-audio-lines-off-cut-14-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.8% { opacity: 0; animation-timing-function: steps(1, end); }
  69.76% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-off-fx-bar-18 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  28% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  32% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  47.2% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  53.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  59.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  71.68%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-off-fx-bar-18-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; animation-timing-function: steps(1, end); }
  71.68% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-off-cut-18 {
  0%, 71.6% { transform: none; }
  71.68% { transform: none; animation-timing-function: ease-out; }
  75.68% { transform: scaleY(.78); animation-timing-function: ease-in-out; }
  82.08% { transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  88.48% { transform: scaleY(.98); animation-timing-function: ease-in-out; }
  94.08%, 100% { transform: none; }
}
@keyframes la-audio-lines-off-cut-18-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.4% { opacity: 0; animation-timing-function: steps(1, end); }
  71.68% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  12%, 64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: linear; }
  73.6%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-lines-off .la-audio-lines-off__bar-2, .la-audio-lines-off .la-audio-lines-off__bar-6, .la-audio-lines-off .la-audio-lines-off__bar-22, .la-audio-lines-off .la-audio-lines-off__fx-bar-10, .la-audio-lines-off .la-audio-lines-off__cut-10, .la-audio-lines-off .la-audio-lines-off__fx-bar-14, .la-audio-lines-off .la-audio-lines-off__cut-14, .la-audio-lines-off .la-audio-lines-off__fx-bar-18, .la-audio-lines-off .la-audio-lines-off__cut-18, .la-audio-lines-off .la-audio-lines-off__slash { animation: none !important; } }
`

export function AudioLinesOffIcon({ size = 24, animate, className, ...props }: AudioLinesOffIconProps) {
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
      className={`la-audio-lines-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-audio-lines-off__bar-2" pathLength={1} d="M2 10v3" />
      <path className="la-audio-lines-off__bar-6" pathLength={1} d="M6 6v11" />
      <path className="la-audio-lines-off__bar-22" pathLength={1} d="M22 10v3" />
      <path className="la-audio-lines-off__fx-bar-10" pathLength={1} d="M10 3v18" />
      <g className="la-audio-lines-off__cut-10">
        <path d="M10 10v11" />
        <path d="M10 3v1.35" />
      </g>
      <path className="la-audio-lines-off__fx-bar-14" pathLength={1} d="M14 8v7" />
      <g className="la-audio-lines-off__cut-14">
        <path d="M14 14v1" />
        <path d="M14 8v.35" />
      </g>
      <path className="la-audio-lines-off__fx-bar-18" pathLength={1} d="M18 5v13" />
      <g className="la-audio-lines-off__cut-18">
        <path d="M18 5v7.35" />
      </g>
      <path className="la-audio-lines-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default AudioLinesOffIcon
