import type { SVGProps } from 'react'

export interface TrendingDownPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crash: the line is reeled in and the rocket from trending-up sets off on its own trail, but this one dips, just makes it
// over the hump, tips over and nose-dives into the corner: boom, and the crash leaves the arrow behind.
const css = `
.la-trending-down-playful { overflow: visible; }
.la-trending-down-playful .la-trending-down-playful__fx-rocket, .la-trending-down-playful .la-trending-down-playful__fx-boom { opacity: 0; }
.la-trending-down-playful .la-trending-down-playful__fx-rocket-size { transform-box: view-box; transform-origin: 0px 0px; }
.la-trending-down-playful .la-trending-down-playful__fx-rocket-in { offset-path: path("M2 7l5.6 5.6q.9.9 1.8 0l3.2-3.2q.9-.9 1.8 0L22 17"); }
.la-trending-down-playful .la-trending-down-playful__fx-boom-in { transform-box: view-box; transform-origin: 19px 14px; }
.la-trending-down-playful:hover .la-trending-down-playful__line, .la-trending-down-playful.la-on .la-trending-down-playful__line { animation: la-trending-down-playful-line 1.1s both; }
.la-trending-down-playful:hover .la-trending-down-playful__jolt, .la-trending-down-playful.la-on .la-trending-down-playful__jolt { animation: la-trending-down-playful-jolt 1.1s both; }
.la-trending-down-playful:hover .la-trending-down-playful__head, .la-trending-down-playful.la-on .la-trending-down-playful__head { animation: la-trending-down-playful-head 1.1s steps(1, end) both; }
.la-trending-down-playful:hover .la-trending-down-playful__fx-rocket, .la-trending-down-playful.la-on .la-trending-down-playful__fx-rocket { animation: la-trending-down-playful-fx-rocket 1.1s steps(1, end) both; }
.la-trending-down-playful:hover .la-trending-down-playful__fx-rocket-in, .la-trending-down-playful.la-on .la-trending-down-playful__fx-rocket-in { animation: la-trending-down-playful-fx-rocket-in 1.1s both; }
.la-trending-down-playful:hover .la-trending-down-playful__fx-rocket-size, .la-trending-down-playful.la-on .la-trending-down-playful__fx-rocket-size { animation: la-trending-down-playful-fx-rocket-size 1.1s both; }
.la-trending-down-playful:hover .la-trending-down-playful__fx-boom, .la-trending-down-playful.la-on .la-trending-down-playful__fx-boom { animation: la-trending-down-playful-fx-boom 1.1s steps(1, end) both; }
.la-trending-down-playful:hover .la-trending-down-playful__fx-boom-in, .la-trending-down-playful.la-on .la-trending-down-playful__fx-boom-in { animation: la-trending-down-playful-fx-boom-in 1.1s both; }
@keyframes la-trending-down-playful-line {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.91% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.936351; animation-timing-function: steps(1, end); }
  18.18% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.936351; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  43.64% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.512023; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.141443; animation-timing-function: linear; }
  63.64% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.73%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-trending-down-playful-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.55% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.82%, 100% { transform: none; }
}
@keyframes la-trending-down-playful-head {
  0% { opacity: 1; }
  2.73% { opacity: 0; }
  75.45%, 100% { opacity: 1; }
}
@keyframes la-trending-down-playful-fx-rocket {
  0% { opacity: 0; }
  8.18% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@keyframes la-trending-down-playful-fx-rocket-in {
  0% { offset-distance: 14.85%; animation-timing-function: steps(1, end); }
  18.18% { offset-distance: 14.85%; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  43.64% { offset-distance: 57.99%; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { offset-distance: 91.94%; }
}
@keyframes la-trending-down-playful-fx-rocket-size {
  0% { transform: scale(.4); animation-timing-function: steps(1, end); }
  8.18% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.36% { transform: none; animation-timing-function: steps(1, end); }
  18.18% { transform: none; animation-timing-function: linear; }
  60%, 100% { transform: scale(1.2); }
}
@keyframes la-trending-down-playful-fx-boom {
  0% { opacity: 0; }
  60% { opacity: 1; }
  80.91%, 100% { opacity: 0; }
}
@keyframes la-trending-down-playful-fx-boom-in {
  0% { transform: scale(.5); animation-timing-function: steps(1, end); }
  60% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.27% { transform: none; animation-timing-function: steps(1, end); }
  74.55% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.91%, 100% { transform: scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-trending-down-playful .la-trending-down-playful__line, .la-trending-down-playful .la-trending-down-playful__jolt, .la-trending-down-playful .la-trending-down-playful__head, .la-trending-down-playful .la-trending-down-playful__fx-rocket, .la-trending-down-playful .la-trending-down-playful__fx-rocket-in, .la-trending-down-playful .la-trending-down-playful__fx-rocket-size, .la-trending-down-playful .la-trending-down-playful__fx-boom, .la-trending-down-playful .la-trending-down-playful__fx-boom-in { animation: none !important; } }
`

export function TrendingDownPlayfulIcon({ size = 24, animate, className, ...props }: TrendingDownPlayfulIconProps) {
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
      className={`la-trending-down-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-trending-down-playful__jolt">
        <path className="la-trending-down-playful__head" d="M16 17h6v-6" />
        <path className="la-trending-down-playful__line" pathLength={1} d="m22 17-8.5-8.5-5 5L2 7" />
      </g>
      <g className="la-trending-down-playful__fx-rocket" fill="currentColor" stroke="none">
        <g className="la-trending-down-playful__fx-rocket-in">
          <path className="la-trending-down-playful__fx-rocket-size" fillRule="evenodd" d="M4.4 0C3-2 1-2.4-1.6-2.3L-3.6-3.7V3.7L-1.6 2.3C1 2.4 3 2 4.4 0zM1.7 0a.9.9 0 1 0-1.8 0 .9.9 0 0 0 1.8 0z" />
        </g>
      </g>
      <g className="la-trending-down-playful__fx-boom" fill="currentColor" stroke="none">
        <path className="la-trending-down-playful__fx-boom-in" d="M18.60 7.20 L19.90 10.23 L22.84 8.74 L21.89 11.90 L25.10 12.65 L22.34 14.46 L24.32 17.10 L21.04 16.71 L20.86 20.00 L18.60 17.60 L16.34 20.00 L16.16 16.71 L12.88 17.10 L14.86 14.46 L12.10 12.65 L15.31 11.90 L14.36 8.74 L17.30 10.23z" />
      </g>
    </svg>
  )
}

export default TrendingDownPlayfulIcon
