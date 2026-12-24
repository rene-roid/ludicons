import type { SVGProps } from 'react'

export interface CircleDotDashedPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The dot wakes up as a hungry little yellow friend: it grows a mouth, rolls out to the dashed ring and runs all the
// way round it, gobbling up every dash, then goes back to the middle and is a dot again, and the dashes pop back in
// one after another.
const css = `
.la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap-out, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap-top, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap-low { transform-origin: 0 0; }
.la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap { opacity: 0; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__fx-lap, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__fx-lap { animation: la-circle-dot-dashed-playful-lap 1.25s both, la-circle-dot-dashed-playful-lap-show 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__fx-lap-out, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__fx-lap-out { animation: la-circle-dot-dashed-playful-out 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__dot, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__dot { animation: la-circle-dot-dashed-playful-dot-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__fx-lap-top, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__fx-lap-top { animation: la-circle-dot-dashed-playful-lap-top 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__fx-lap-low, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__fx-lap-low { animation: la-circle-dot-dashed-playful-lap-low 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d0, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d0 { animation: la-circle-dot-dashed-playful-d0-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d1, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d1 { animation: la-circle-dot-dashed-playful-d1-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d2, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d2 { animation: la-circle-dot-dashed-playful-d2-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d3, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d3 { animation: la-circle-dot-dashed-playful-d3-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d4, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d4 { animation: la-circle-dot-dashed-playful-d4-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d5, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d5 { animation: la-circle-dot-dashed-playful-d5-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d6, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d6 { animation: la-circle-dot-dashed-playful-d6-hide 1.25s both; }
.la-circle-dot-dashed-playful:hover .la-circle-dot-dashed-playful__d7, .la-circle-dot-dashed-playful.la-on .la-circle-dot-dashed-playful__d7 { animation: la-circle-dot-dashed-playful-d7-hide 1.25s both; }
@keyframes la-circle-dot-dashed-playful-lap {
  0% { transform: rotate(-22.5deg); animation-timing-function: linear; }
  16% { transform: rotate(-22.5deg); animation-timing-function: linear; }
  72%, 100% { transform: rotate(337.5deg); }
}
@keyframes la-circle-dot-dashed-playful-lap-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.4% { opacity: 1; animation-timing-function: steps(1, end); }
  85.2%, 100% { opacity: 0; }
}
@keyframes la-circle-dot-dashed-playful-out {
  0% { transform: translate(0px, 8.3px) scale(0.59); animation-timing-function: linear; }
  2.4% { transform: translate(0px, 8.3px) scale(0.59); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: none; animation-timing-function: linear; }
  72% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.8%, 100% { transform: translate(0px, 8.3px) scale(0.59); }
}
@keyframes la-circle-dot-dashed-playful-dot-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.4% { opacity: 0; animation-timing-function: steps(1, end); }
  85.2%, 100% { opacity: 1; }
}
@keyframes la-circle-dot-dashed-playful-lap-top {
  0% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { transform: rotate(-42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.5% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.2%, 100% { transform: rotate(-2deg); }
}
@keyframes la-circle-dot-dashed-playful-lap-low {
  0% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.5% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.2%, 100% { transform: rotate(2deg); }
}
@keyframes la-circle-dot-dashed-playful-d0-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  19.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  74% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.2%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dot-dashed-playful-d1-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  75.84% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.04%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dot-dashed-playful-d2-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  33.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  77.68% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.88%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dot-dashed-playful-d3-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  79.52% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.72%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dot-dashed-playful-d4-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  47.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  81.36% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.56%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dot-dashed-playful-d5-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  83.2% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.4%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dot-dashed-playful-d6-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  85.04% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.24%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-dot-dashed-playful-d7-hide {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  68.5% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  86.88% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.08%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap-out, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__dot, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap-top, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__fx-lap-low, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d0, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d1, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d2, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d3, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d4, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d5, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d6, .la-circle-dot-dashed-playful .la-circle-dot-dashed-playful__d7 { animation: none !important; } }
`

export function CircleDotDashedPlayfulIcon({ size = 24, animate, className, ...props }: CircleDotDashedPlayfulIconProps) {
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
      className={`la-circle-dot-dashed-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-dot-dashed-playful__d0" pathLength={1} d="M10.1 2.18a9.9 9.9 0 0 1 3.8 0" />
      <path className="la-circle-dot-dashed-playful__d1" pathLength={1} d="M17.6 3.71a10 10 0 0 1 2.69 2.7" />
      <path className="la-circle-dot-dashed-playful__d2" pathLength={1} d="M21.82 10.1a9.9 9.9 0 0 1 0 3.8" />
      <path className="la-circle-dot-dashed-playful__d3" pathLength={1} d="M20.29 17.6a10 10 0 0 1-2.7 2.69" />
      <path className="la-circle-dot-dashed-playful__d4" pathLength={1} d="M13.9 21.82a9.9 9.9 0 0 1-3.8 0" />
      <path className="la-circle-dot-dashed-playful__d5" pathLength={1} d="M6.4 20.29a10 10 0 0 1-2.69-2.7" />
      <path className="la-circle-dot-dashed-playful__d6" pathLength={1} d="M2.18 13.9a9.9 9.9 0 0 1 0-3.8" />
      <path className="la-circle-dot-dashed-playful__d7" pathLength={1} d="M3.71 6.4a10 10 0 0 1 2.7-2.69" />
      <circle className="la-circle-dot-dashed-playful__dot" cx="12" cy="12" r="1" />
      <g className="la-circle-dot-dashed-playful__fx-lap">
        <g transform="translate(12 3.7)">
          <g className="la-circle-dot-dashed-playful__fx-lap-out" fill="currentColor" strokeWidth={.5}>
            <path className="la-circle-dot-dashed-playful__fx-lap-top" d="M-3.4 0A3.4 3.4 0 0 1 3.4 0z" />
            <path className="la-circle-dot-dashed-playful__fx-lap-low" d="M-3.4 0A3.4 3.4 0 0 0 3.4 0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CircleDotDashedPlayfulIcon
