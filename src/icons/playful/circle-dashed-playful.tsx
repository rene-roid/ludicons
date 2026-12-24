import type { SVGProps } from 'react'

export interface CircleDashedPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A trail of pellets: a hungry little round fellow pops up between two dashes, runs once round the ring gobbling up
// every dash in his way, and is off; then the dashes pop back in one after another.
const css = `
.la-circle-dashed-playful .la-circle-dashed-playful__fx-lap { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-dashed-playful .la-circle-dashed-playful__fx-lap-out, .la-circle-dashed-playful .la-circle-dashed-playful__fx-lap-top, .la-circle-dashed-playful .la-circle-dashed-playful__fx-lap-low { transform-origin: 0 0; }
.la-circle-dashed-playful .la-circle-dashed-playful__fx-lap { opacity: 0; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__fx-lap, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__fx-lap { animation: la-circle-dashed-playful-lap 1.25s both, la-circle-dashed-playful-lap-show 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__fx-lap-out, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__fx-lap-out { animation: la-circle-dashed-playful-out 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__fx-lap-top, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__fx-lap-top { animation: la-circle-dashed-playful-lap-top 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__fx-lap-low, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__fx-lap-low { animation: la-circle-dashed-playful-lap-low 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d0, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d0 { animation: la-circle-dashed-playful-d0-hide 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d1, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d1 { animation: la-circle-dashed-playful-d1-hide 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d2, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d2 { animation: la-circle-dashed-playful-d2-hide 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d3, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d3 { animation: la-circle-dashed-playful-d3-hide 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d4, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d4 { animation: la-circle-dashed-playful-d4-hide 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d5, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d5 { animation: la-circle-dashed-playful-d5-hide 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d6, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d6 { animation: la-circle-dashed-playful-d6-hide 1.25s both; }
.la-circle-dashed-playful:hover .la-circle-dashed-playful__d7, .la-circle-dashed-playful.la-on .la-circle-dashed-playful__d7 { animation: la-circle-dashed-playful-d7-hide 1.25s both; }
@keyframes la-circle-dashed-playful-lap {
  0% { transform: rotate(-22.5deg); animation-timing-function: linear; }
  8.8% { transform: rotate(-22.5deg); animation-timing-function: linear; }
  68%, 100% { transform: rotate(337.5deg); }
}
@keyframes la-circle-dashed-playful-lap-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; }
}
@keyframes la-circle-dashed-playful-out {
  0% { transform: scale(0.3); animation-timing-function: linear; }
  1.6% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: none; animation-timing-function: linear; }
  68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  76%, 100% { transform: scale(0); }
}
@keyframes la-circle-dashed-playful-lap-top {
  0% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.8% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.2% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.9% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.6% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.3% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.7% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.1% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.8% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.2% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.9% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.6% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.3% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.2%, 100% { transform: rotate(-2deg); }
}
@keyframes la-circle-dashed-playful-lap-low {
  0% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.8% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.2% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.9% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.6% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.3% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.7% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.1% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.8% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.2% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.9% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.6% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.3% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.2%, 100% { transform: rotate(2deg); }
}
@keyframes la-circle-dashed-playful-d0-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  72% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.2%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dashed-playful-d1-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  19.9% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  74.16% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.36%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dashed-playful-d2-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27.3% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  76.32% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dashed-playful-d3-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.7% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  78.48% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.68%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dashed-playful-d4-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  42.1% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  80.64% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.84%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dashed-playful-d5-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  49.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  82.8% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dashed-playful-d6-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  56.9% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  84.96% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.16%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dashed-playful-d7-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.3% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  87.12% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.32%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dashed-playful .la-circle-dashed-playful__fx-lap, .la-circle-dashed-playful .la-circle-dashed-playful__fx-lap-out, .la-circle-dashed-playful .la-circle-dashed-playful__fx-lap-top, .la-circle-dashed-playful .la-circle-dashed-playful__fx-lap-low, .la-circle-dashed-playful .la-circle-dashed-playful__d0, .la-circle-dashed-playful .la-circle-dashed-playful__d1, .la-circle-dashed-playful .la-circle-dashed-playful__d2, .la-circle-dashed-playful .la-circle-dashed-playful__d3, .la-circle-dashed-playful .la-circle-dashed-playful__d4, .la-circle-dashed-playful .la-circle-dashed-playful__d5, .la-circle-dashed-playful .la-circle-dashed-playful__d6, .la-circle-dashed-playful .la-circle-dashed-playful__d7 { animation: none !important; } }
`

export function CircleDashedPlayfulIcon({ size = 24, animate, className, ...props }: CircleDashedPlayfulIconProps) {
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
      className={`la-circle-dashed-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-dashed-playful__d0" pathLength={1} d="M10.1 2.182a10 10 0 0 1 3.8 0" />
      <path className="la-circle-dashed-playful__d1" pathLength={1} d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />
      <path className="la-circle-dashed-playful__d2" pathLength={1} d="M21.818 10.1a10 10 0 0 1 0 3.8" />
      <path className="la-circle-dashed-playful__d3" pathLength={1} d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />
      <path className="la-circle-dashed-playful__d4" pathLength={1} d="M13.9 21.818a10 10 0 0 1-3.8 0" />
      <path className="la-circle-dashed-playful__d5" pathLength={1} d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />
      <path className="la-circle-dashed-playful__d6" pathLength={1} d="M2.182 13.9a10 10 0 0 1 0-3.8" />
      <path className="la-circle-dashed-playful__d7" pathLength={1} d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
      <g className="la-circle-dashed-playful__fx-lap">
        <g transform="translate(12 3.7)">
          <g className="la-circle-dashed-playful__fx-lap-out" fill="currentColor" strokeWidth={.5}>
            <path className="la-circle-dashed-playful__fx-lap-top" d="M-3.4 0A3.4 3.4 0 0 1 3.4 0z" />
            <path className="la-circle-dashed-playful__fx-lap-low" d="M-3.4 0A3.4 3.4 0 0 0 3.4 0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CircleDashedPlayfulIcon
