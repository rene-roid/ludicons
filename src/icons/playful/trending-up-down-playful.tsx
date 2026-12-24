import type { SVGProps } from 'react'

export interface TrendingUpDownPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Anybody's guess: the rocket from trending-up comes along the line, and where it forks it splits in two: one blasts off
// up and away, the other nose-dives into the bottom corner, boom.
const css = `
.la-trending-up-down-playful { overflow: visible; }
.la-trending-up-down-playful .la-trending-up-down-playful__fx-rocket, .la-trending-up-down-playful .la-trending-up-down-playful__fx-second, .la-trending-up-down-playful .la-trending-up-down-playful__fx-boom { opacity: 0; }
.la-trending-up-down-playful .la-trending-up-down-playful__fx-rocket-size, .la-trending-up-down-playful .la-trending-up-down-playful__fx-second-size { transform-box: view-box; transform-origin: 0px 0px; }
.la-trending-up-down-playful .la-trending-up-down-playful__fx-rocket-in { offset-path: path("M2 14l5.1-5.1q.9-.9 1.8 0l2.2 2.2q.9.9 1.8 0L21 3L32.3-8.3"); }
.la-trending-up-down-playful .la-trending-up-down-playful__fx-second-in { offset-path: path("M12 12l9 9"); }
.la-trending-up-down-playful .la-trending-up-down-playful__fx-boom-in { transform-box: view-box; transform-origin: 18.4px 18.4px; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__line, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__line { animation: la-trending-up-down-playful-line 1.15s both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__branch-in, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__branch-in { animation: la-trending-up-down-playful-branch-in 1.15s steps(1, end) both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__branch, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__branch { animation: la-trending-up-down-playful-branch 1.15s both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__head-up, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__head-up { animation: la-trending-up-down-playful-head-up 1.15s steps(1, end) both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__head-down, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__head-down { animation: la-trending-up-down-playful-head-down 1.15s steps(1, end) both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-rocket, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-rocket { animation: la-trending-up-down-playful-fx-rocket 1.15s steps(1, end) both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-rocket-in, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-rocket-in { animation: la-trending-up-down-playful-fx-rocket-in 1.15s both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-rocket-size, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-rocket-size { animation: la-trending-up-down-playful-fx-rocket-size 1.15s both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-second, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-second { animation: la-trending-up-down-playful-fx-second 1.15s steps(1, end) both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-second-in, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-second-in { animation: la-trending-up-down-playful-fx-second-in 1.15s both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-second-size, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-second-size { animation: la-trending-up-down-playful-fx-second-size 1.15s both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-boom, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-boom { animation: la-trending-up-down-playful-fx-boom 1.15s steps(1, end) both; }
.la-trending-up-down-playful:hover .la-trending-up-down-playful__fx-boom-in, .la-trending-up-down-playful.la-on .la-trending-up-down-playful__fx-boom-in { animation: la-trending-up-down-playful-fx-boom-in 1.15s both; }
@keyframes la-trending-up-down-playful-line {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.43% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.933036; animation-timing-function: steps(1, end); }
  16.52% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.933036; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  37.39% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.562872; animation-timing-function: cubic-bezier(.4, .2, .8, .8); }
  62.61% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.141369; animation-timing-function: linear; }
  66.09% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.17%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-down-playful-branch-in {
  0% { opacity: 1; }
  5.22% { opacity: 0; }
  50.43%, 100% { opacity: 1; }
}
@keyframes la-trending-up-down-playful-branch {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5.22% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.7; animation-timing-function: steps(1, end); }
  45.22% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.6, .3, .9, .8); }
  62.61% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.3; animation-timing-function: linear; }
  66.09% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.17%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-down-playful-head-up {
  0% { opacity: 1; }
  2.61% { opacity: 0; }
  62.61%, 100% { opacity: 1; }
}
@keyframes la-trending-up-down-playful-head-down {
  0% { opacity: 1; }
  2.61% { opacity: 0; }
  76.52%, 100% { opacity: 1; }
}
@keyframes la-trending-up-down-playful-fx-rocket {
  0% { opacity: 0; }
  7.83% { opacity: 1; }
  75.65%, 100% { opacity: 0; }
}
@keyframes la-trending-up-down-playful-fx-rocket-in {
  0% { offset-distance: 9.795%; animation-timing-function: steps(1, end); }
  16.52% { offset-distance: 9.795%; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  37.39% { offset-distance: 33%; animation-timing-function: cubic-bezier(.4, .2, .8, .8); }
  62.61% { offset-distance: 59.19%; animation-timing-function: cubic-bezier(.3, .3, .7, 1); }
  75.65%, 100% { offset-distance: 88.34%; }
}
@keyframes la-trending-up-down-playful-fx-rocket-size {
  0% { transform: scale(.4); animation-timing-function: steps(1, end); }
  7.83% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.65% { transform: scale(.9); animation-timing-function: steps(1, end); }
  62.61% { transform: scale(.9); animation-timing-function: linear; }
  75.65%, 100% { transform: scale(.35); }
}
@keyframes la-trending-up-down-playful-fx-second {
  0% { opacity: 0; }
  37.39% { opacity: 1; }
  62.61%, 100% { opacity: 0; }
}
@keyframes la-trending-up-down-playful-fx-second-in {
  0% { offset-distance: 3.928%; animation-timing-function: steps(1, end); }
  37.39% { offset-distance: 3.928%; animation-timing-function: cubic-bezier(.4, .2, .8, .8); }
  62.61%, 100% { offset-distance: 86.41%; }
}
@keyframes la-trending-up-down-playful-fx-second-size {
  0% { transform: scale(.5); animation-timing-function: steps(1, end); }
  37.39% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.22%, 100% { transform: scale(.9); }
}
@keyframes la-trending-up-down-playful-fx-boom {
  0% { opacity: 0; }
  62.61% { opacity: 1; }
  81.74%, 100% { opacity: 0; }
}
@keyframes la-trending-up-down-playful-fx-boom-in {
  0% { transform: scale(.5); animation-timing-function: steps(1, end); }
  62.61% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.57% { transform: none; animation-timing-function: steps(1, end); }
  75.65% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.74%, 100% { transform: scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-trending-up-down-playful .la-trending-up-down-playful__line, .la-trending-up-down-playful .la-trending-up-down-playful__branch-in, .la-trending-up-down-playful .la-trending-up-down-playful__branch, .la-trending-up-down-playful .la-trending-up-down-playful__head-up, .la-trending-up-down-playful .la-trending-up-down-playful__head-down, .la-trending-up-down-playful .la-trending-up-down-playful__fx-rocket, .la-trending-up-down-playful .la-trending-up-down-playful__fx-rocket-in, .la-trending-up-down-playful .la-trending-up-down-playful__fx-rocket-size, .la-trending-up-down-playful .la-trending-up-down-playful__fx-second, .la-trending-up-down-playful .la-trending-up-down-playful__fx-second-in, .la-trending-up-down-playful .la-trending-up-down-playful__fx-second-size, .la-trending-up-down-playful .la-trending-up-down-playful__fx-boom, .la-trending-up-down-playful .la-trending-up-down-playful__fx-boom-in { animation: none !important; } }
`

export function TrendingUpDownPlayfulIcon({ size = 24, animate, className, ...props }: TrendingUpDownPlayfulIconProps) {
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
      className={`la-trending-up-down-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-trending-up-down-playful__branch-in">
        <path className="la-trending-up-down-playful__branch" pathLength={1} d="M14.828 14.828 21 21" />
      </g>
      <path className="la-trending-up-down-playful__head-down" d="M21 16v5h-5" />
      <path className="la-trending-up-down-playful__line" pathLength={1} d="m21 3-9 9-4-4-6 6" />
      <path className="la-trending-up-down-playful__head-up" d="M21 8V3h-5" />
      <g className="la-trending-up-down-playful__fx-rocket" fill="currentColor" stroke="none">
        <g className="la-trending-up-down-playful__fx-rocket-in">
          <path className="la-trending-up-down-playful__fx-rocket-size" fillRule="evenodd" d="M4.4 0C3-2 1-2.4-1.6-2.3L-3.6-3.7V3.7L-1.6 2.3C1 2.4 3 2 4.4 0zM1.7 0a.9.9 0 1 0-1.8 0 .9.9 0 0 0 1.8 0z" />
        </g>
      </g>
      <g className="la-trending-up-down-playful__fx-second" fill="currentColor" stroke="none">
        <g className="la-trending-up-down-playful__fx-second-in">
          <path className="la-trending-up-down-playful__fx-second-size" fillRule="evenodd" d="M4.4 0C3-2 1-2.4-1.6-2.3L-3.6-3.7V3.7L-1.6 2.3C1 2.4 3 2 4.4 0zM1.7 0a.9.9 0 1 0-1.8 0 .9.9 0 0 0 1.8 0z" />
        </g>
      </g>
      <g className="la-trending-up-down-playful__fx-boom" fill="currentColor" stroke="none">
        <path className="la-trending-up-down-playful__fx-boom-in" d="M18.20 12.80 L19.39 15.34 L22.02 14.38 L21.06 17.01 L23.60 18.20 L21.06 19.39 L22.02 22.02 L19.39 21.06 L18.20 23.60 L17.01 21.06 L14.38 22.02 L15.34 19.39 L12.80 18.20 L15.34 17.01 L14.38 14.38 L17.01 15.34z" />
      </g>
    </svg>
  )
}

export default TrendingUpDownPlayfulIcon
