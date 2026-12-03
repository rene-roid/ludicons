import type { SVGProps } from 'react'

export interface AudioLinesXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the X peels off the corner and the two bars it was cramping stretch down to full length. The
// music plays: the bars hush to stubs and the beat kicks them back past their height in a shockwave from
// the tallest bar. Then the X is stamped back down, knocking those two bars short again, and the hush
// spreads leftward from it as each bar shudders dead. The stretched bars are __fx stand-ins.
const css = `
.la-audio-lines-x .la-audio-lines-x__bar-2 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-2, .la-audio-lines-x.la-on .la-audio-lines-x__bar-2 { animation: la-audio-lines-x-bar-2 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__bar-6 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-6, .la-audio-lines-x.la-on .la-audio-lines-x__bar-6 { animation: la-audio-lines-x-bar-6 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__bar-10 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-10, .la-audio-lines-x.la-on .la-audio-lines-x__bar-10 { animation: la-audio-lines-x-bar-10 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__bar-22 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-22, .la-audio-lines-x.la-on .la-audio-lines-x__bar-22 { animation: la-audio-lines-x-bar-22 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__fx-bar-14 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__fx-bar-14, .la-audio-lines-x.la-on .la-audio-lines-x__fx-bar-14 { animation: la-audio-lines-x-fx-bar-14 1.25s both, la-audio-lines-x-fx-bar-14-on 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__short-14 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__short-14, .la-audio-lines-x.la-on .la-audio-lines-x__short-14 { animation: la-audio-lines-x-short-14 1.25s both, la-audio-lines-x-short-14-on 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__fx-bar-18 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__fx-bar-18, .la-audio-lines-x.la-on .la-audio-lines-x__fx-bar-18 { animation: la-audio-lines-x-fx-bar-18 1.25s both, la-audio-lines-x-fx-bar-18-on 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__short-18 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__short-18, .la-audio-lines-x.la-on .la-audio-lines-x__short-18 { animation: la-audio-lines-x-short-18 1.25s both, la-audio-lines-x-short-18-on 1.25s both; }
.la-audio-lines-x .la-audio-lines-x__x { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__x, .la-audio-lines-x.la-on .la-audio-lines-x__x { animation: la-audio-lines-x-x 1.25s both; }
@keyframes la-audio-lines-x-bar-2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  28% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  32% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  47.2% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  53.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  59.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  76.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  80.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.78); animation-timing-function: ease-in-out; }
  87.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  93.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.98); animation-timing-function: ease-in-out; }
  99.2%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-bar-6 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  16.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  24.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  28.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  44% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  50.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  75.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  79.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.78); animation-timing-function: ease-in-out; }
  85.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  92% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.98); animation-timing-function: ease-in-out; }
  97.6%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-bar-10 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  13.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  21.6% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  25.6% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  40.8% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  47.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  52.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  73.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  77.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.78); animation-timing-function: ease-in-out; }
  84% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  90.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.98); animation-timing-function: ease-in-out; }
  96%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-bar-22 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  23.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  31.2% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  35.2% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  50.4% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  56.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  62.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  68.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  72.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.78); animation-timing-function: ease-in-out; }
  79.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  85.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(.98); animation-timing-function: ease-in-out; }
  91.2%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-fx-bar-14 {
  0%, 4.8% { stroke-dasharray: 0.9071 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.3, 1.5, .5, 1); }
  12.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  16.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  24.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  28.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  44% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  50.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  68% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.4%, 100% { stroke-dasharray: 0.9071 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-fx-bar-14-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; animation-timing-function: steps(1, end); }
  70.4% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-x-short-14 {
  0%, 71.92% { transform: none; }
  72% { transform: none; animation-timing-function: ease-out; }
  76% { transform: scaleY(.78); animation-timing-function: ease-in-out; }
  82.4% { transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  88.8% { transform: scaleY(.98); animation-timing-function: ease-in-out; }
  94.4%, 100% { transform: none; }
}
@keyframes la-audio-lines-x-short-14-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  70.4% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-x-fx-bar-18 {
  0%, 4.8% { stroke-dasharray: 0.6231 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.3, 1.5, .5, 1); }
  12.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  28% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  32% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-in-out; }
  47.2% { stroke-dasharray: 0.65 2; stroke-dashoffset: -0.175; transform: none; animation-timing-function: ease-in-out; }
  53.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  59.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  68% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.4%, 100% { stroke-dasharray: 0.6231 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-fx-bar-18-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; animation-timing-function: steps(1, end); }
  70.4% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-x-short-18 {
  0%, 70.32% { transform: none; }
  70.4% { transform: none; animation-timing-function: ease-out; }
  74.4% { transform: scaleY(.78); animation-timing-function: ease-in-out; }
  80.8% { transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  87.2% { transform: scaleY(.98); animation-timing-function: ease-in-out; }
  92.8%, 100% { transform: none; }
}
@keyframes la-audio-lines-x-short-18-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  70.4% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; animation-timing-function: steps(1, end); }
}
@keyframes la-audio-lines-x-x {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  11.2%, 60.8% { transform: rotate(-90deg) scale(0); opacity: 0; animation-timing-function: steps(1, end); }
  61.6% { transform: translate(-1.5px, -1.5px) scale(1.5) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  64% { opacity: 1; }
  68.8% { transform: scale(.8); animation-timing-function: ease-out; }
  76% { transform: scale(1.12) rotate(4deg); animation-timing-function: ease-in-out; }
  84% { transform: scale(.96) rotate(-1deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-lines-x .la-audio-lines-x__bar-2, .la-audio-lines-x .la-audio-lines-x__bar-6, .la-audio-lines-x .la-audio-lines-x__bar-10, .la-audio-lines-x .la-audio-lines-x__bar-22, .la-audio-lines-x .la-audio-lines-x__fx-bar-14, .la-audio-lines-x .la-audio-lines-x__short-14, .la-audio-lines-x .la-audio-lines-x__fx-bar-18, .la-audio-lines-x .la-audio-lines-x__short-18, .la-audio-lines-x .la-audio-lines-x__x { animation: none !important; } }
`

export function AudioLinesXIcon({ size = 24, animate, className, ...props }: AudioLinesXIconProps) {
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
      className={`la-audio-lines-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-audio-lines-x__bar-2" pathLength={1} d="M2 10v3" />
      <path className="la-audio-lines-x__bar-6" pathLength={1} d="M6 6v11" />
      <path className="la-audio-lines-x__bar-10" pathLength={1} d="M10 3v18" />
      <path className="la-audio-lines-x__bar-22" pathLength={1} d="M22 10v3" />
      <path className="la-audio-lines-x__fx-bar-14" pathLength={1} d="M14 8v7" />
      <path className="la-audio-lines-x__short-14" d="M14 8v6.35" />
      <path className="la-audio-lines-x__fx-bar-18" pathLength={1} d="M18 5v13" />
      <path className="la-audio-lines-x__short-18" d="M18 5v8.1" />
      <g className="la-audio-lines-x__x">
        <path d="m17 17 5 5" />
        <path d="m22 17-5 5" />
      </g>
    </svg>
  )
}

export default AudioLinesXIcon
