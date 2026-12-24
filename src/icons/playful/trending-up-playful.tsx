import type { SVGProps } from 'react'

export interface TrendingUpPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// To the moon: the line is reeled in and a rocket is standing at the bottom of it; it crouches, blasts off, leaving the
// line behind as its trail, up, down and up again, and flies on out of the corner into the distance: up only.
const css = `
.la-trending-up-playful { overflow: visible; }
.la-trending-up-playful .la-trending-up-playful__fx-rocket { opacity: 0; }
.la-trending-up-playful .la-trending-up-playful__fx-rocket-size { transform-box: view-box; transform-origin: 0px 0px; }
.la-trending-up-playful .la-trending-up-playful__fx-rocket-in { offset-path: path("M2 17l5.6-5.6q.9-.9 1.8 0l3.2 3.2q.9.9 1.8 0L22 7L36.14-7.14"); }
.la-trending-up-playful:hover .la-trending-up-playful__line, .la-trending-up-playful.la-on .la-trending-up-playful__line { animation: la-trending-up-playful-line 1.05s both; }
.la-trending-up-playful:hover .la-trending-up-playful__head, .la-trending-up-playful.la-on .la-trending-up-playful__head { animation: la-trending-up-playful-head 1.05s steps(1, end) both; }
.la-trending-up-playful:hover .la-trending-up-playful__fx-rocket, .la-trending-up-playful.la-on .la-trending-up-playful__fx-rocket { animation: la-trending-up-playful-fx-rocket 1.05s steps(1, end) both; }
.la-trending-up-playful:hover .la-trending-up-playful__fx-rocket-in, .la-trending-up-playful.la-on .la-trending-up-playful__fx-rocket-in { animation: la-trending-up-playful-fx-rocket-in 1.05s both; }
.la-trending-up-playful:hover .la-trending-up-playful__fx-rocket-size, .la-trending-up-playful.la-on .la-trending-up-playful__fx-rocket-size { animation: la-trending-up-playful-fx-rocket-size 1.05s both; }
@keyframes la-trending-up-playful-line {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.43% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.936351; animation-timing-function: steps(1, end); }
  22.38% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.936351; animation-timing-function: cubic-bezier(.5, 0, .75, .75); }
  65.71% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.127298; animation-timing-function: linear; }
  69.52% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.62%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-playful-head {
  0% { opacity: 1; }
  2.86% { opacity: 0; }
  65.71%, 100% { opacity: 1; }
}
@keyframes la-trending-up-playful-fx-rocket {
  0% { opacity: 0; }
  8.57% { opacity: 1; }
  81.9%, 100% { opacity: 0; }
}
@keyframes la-trending-up-playful-fx-rocket-in {
  0% { offset-distance: 11.18%; animation-timing-function: steps(1, end); }
  14.29% { offset-distance: 11.18%; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.38% { offset-distance: 8.699%; animation-timing-function: cubic-bezier(.5, 0, .75, .75); }
  65.71% { offset-distance: 56.5%; animation-timing-function: cubic-bezier(.3, .3, .7, 1); }
  81.9%, 100% { offset-distance: 89.64%; }
}
@keyframes la-trending-up-playful-fx-rocket-size {
  0% { transform: scale(.4); animation-timing-function: steps(1, end); }
  8.57% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.14% { transform: none; animation-timing-function: steps(1, end); }
  22.38% { transform: none; animation-timing-function: linear; }
  65.71% { transform: scale(1.2); animation-timing-function: linear; }
  81.9%, 100% { transform: scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-trending-up-playful .la-trending-up-playful__line, .la-trending-up-playful .la-trending-up-playful__head, .la-trending-up-playful .la-trending-up-playful__fx-rocket, .la-trending-up-playful .la-trending-up-playful__fx-rocket-in, .la-trending-up-playful .la-trending-up-playful__fx-rocket-size { animation: none !important; } }
`

export function TrendingUpPlayfulIcon({ size = 24, animate, className, ...props }: TrendingUpPlayfulIconProps) {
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
      className={`la-trending-up-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-trending-up-playful__head" d="M16 7h6v6" />
      <path className="la-trending-up-playful__line" pathLength={1} d="m22 7-8.5 8.5-5-5L2 17" />
      <g className="la-trending-up-playful__fx-rocket" fill="currentColor" stroke="none">
        <g className="la-trending-up-playful__fx-rocket-in">
          <path className="la-trending-up-playful__fx-rocket-size" fillRule="evenodd" d="M4.4 0C3-2 1-2.4-1.6-2.3L-3.6-3.7V3.7L-1.6 2.3C1 2.4 3 2 4.4 0zM1.7 0a.9.9 0 1 0-1.8 0 .9.9 0 0 0 1.8 0z" />
        </g>
      </g>
    </svg>
  )
}

export default TrendingUpPlayfulIcon
