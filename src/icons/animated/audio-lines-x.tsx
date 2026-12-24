import type { SVGProps } from 'react'

export interface AudioLinesXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the two strokes of the X are pulled back and the two bars it was cramping stretch down to full length. The music
// plays: the bars hush to stubs and swell back past their height, from the tallest one outwards. Then the X is struck again,
// one stroke after the other, and those two bars are cut short by it. The stretched bars are __fx stand-ins.
const css = `
.la-audio-lines-x .la-audio-lines-x__bar-2 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-2, .la-audio-lines-x.la-on .la-audio-lines-x__bar-2 { animation: la-audio-lines-x-bar-2 1.15s both; }
.la-audio-lines-x .la-audio-lines-x__bar-6 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-6, .la-audio-lines-x.la-on .la-audio-lines-x__bar-6 { animation: la-audio-lines-x-bar-6 1.15s both; }
.la-audio-lines-x .la-audio-lines-x__bar-10 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-10, .la-audio-lines-x.la-on .la-audio-lines-x__bar-10 { animation: la-audio-lines-x-bar-10 1.15s both; }
.la-audio-lines-x .la-audio-lines-x__bar-22 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__bar-22, .la-audio-lines-x.la-on .la-audio-lines-x__bar-22 { animation: la-audio-lines-x-bar-22 1.15s both; }
.la-audio-lines-x .la-audio-lines-x__fx-bar-14 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__fx-bar-14, .la-audio-lines-x.la-on .la-audio-lines-x__fx-bar-14 { animation: la-audio-lines-x-fx-bar-14 1.15s both, la-audio-lines-x-fx-bar-14-on 1.15s both; }
.la-audio-lines-x .la-audio-lines-x__short-14 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__short-14, .la-audio-lines-x.la-on .la-audio-lines-x__short-14 { animation: la-audio-lines-x-short-14-on 1.15s both; }
.la-audio-lines-x .la-audio-lines-x__fx-bar-18 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__fx-bar-18, .la-audio-lines-x.la-on .la-audio-lines-x__fx-bar-18 { animation: la-audio-lines-x-fx-bar-18 1.15s both, la-audio-lines-x-fx-bar-18-on 1.15s both; }
.la-audio-lines-x .la-audio-lines-x__short-18 { transform-box: fill-box; transform-origin: center; }
.la-audio-lines-x:hover .la-audio-lines-x__short-18, .la-audio-lines-x.la-on .la-audio-lines-x__short-18 { animation: la-audio-lines-x-short-18-on 1.15s both; }
.la-audio-lines-x:hover .la-audio-lines-x__x-a, .la-audio-lines-x.la-on .la-audio-lines-x__x-a { animation: la-audio-lines-x-x-a 1.15s both; }
.la-audio-lines-x:hover .la-audio-lines-x__x-b, .la-audio-lines-x.la-on .la-audio-lines-x__x-b { animation: la-audio-lines-x-x-b 1.15s both; }
@keyframes la-audio-lines-x-bar-2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  28% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  32% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-out; }
  59.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-bar-6 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  16.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  24.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  28.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-out; }
  56% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-bar-10 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  13.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  21.6% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  25.6% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-out; }
  52.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-bar-22 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  23.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  31.2% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  35.2% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-out; }
  62.4% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-fx-bar-14 {
  0%, 4.8% { stroke-dasharray: 0.9071 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  16.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  24.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  28.8% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-out; }
  56% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  64% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77%, 100% { stroke-dasharray: 0.9071 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-fx-bar-14-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; }
}
@keyframes la-audio-lines-x-short-14-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 1; }
}
@keyframes la-audio-lines-x-fx-bar-18 {
  0%, 4.8% { stroke-dasharray: 0.6231 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.8% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  20% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, 0); }
  28% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; }
  32% { stroke-dasharray: 0.15 2; stroke-dashoffset: -0.425; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleY(1.15); animation-timing-function: ease-out; }
  59.2% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
  64% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77%, 100% { stroke-dasharray: 0.6231 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-audio-lines-x-fx-bar-18-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; }
}
@keyframes la-audio-lines-x-short-18-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.8% { opacity: 0; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 1; }
}
@keyframes la-audio-lines-x-x-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  8.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-audio-lines-x-x-b {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  11.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-lines-x .la-audio-lines-x__bar-2, .la-audio-lines-x .la-audio-lines-x__bar-6, .la-audio-lines-x .la-audio-lines-x__bar-10, .la-audio-lines-x .la-audio-lines-x__bar-22, .la-audio-lines-x .la-audio-lines-x__fx-bar-14, .la-audio-lines-x .la-audio-lines-x__short-14, .la-audio-lines-x .la-audio-lines-x__fx-bar-18, .la-audio-lines-x .la-audio-lines-x__short-18, .la-audio-lines-x .la-audio-lines-x__x-a, .la-audio-lines-x .la-audio-lines-x__x-b { animation: none !important; } }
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
      <path className="la-audio-lines-x__x-a" pathLength={1} d="m17 17 5 5" />
      <path className="la-audio-lines-x__x-b" pathLength={1} d="m22 17-5 5" />
    </svg>
  )
}

export default AudioLinesXIcon
