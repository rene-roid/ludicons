import type { SVGProps } from 'react'

export interface SplinePointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pointer moves up to the curve, grabs it by the middle and pulls it down taut; it lets go and the curve snaps back.
// The curve is swapped for its two halves, each turning about its own anchor so that they always meet at the pointer.
const css = `
.la-spline-pointer .la-spline-pointer__fx-low, .la-spline-pointer .la-spline-pointer__fx-high { opacity: 0; transform-box: view-box; }
.la-spline-pointer .la-spline-pointer__fx-low { transform-origin: 5px 19px; }
.la-spline-pointer .la-spline-pointer__fx-high { transform-origin: 19px 5px; }
.la-spline-pointer:hover .la-spline-pointer__curve, .la-spline-pointer.la-on .la-spline-pointer__curve { animation: la-spline-pointer-hide 1.1s both; }
.la-spline-pointer:hover .la-spline-pointer__fx-low, .la-spline-pointer.la-on .la-spline-pointer__fx-low { animation: la-spline-pointer-show 1.1s both, la-spline-pointer-low 1.1s both; }
.la-spline-pointer:hover .la-spline-pointer__fx-high, .la-spline-pointer.la-on .la-spline-pointer__fx-high { animation: la-spline-pointer-show 1.1s both, la-spline-pointer-high 1.1s both; }
.la-spline-pointer:hover .la-spline-pointer__pointer, .la-spline-pointer.la-on .la-spline-pointer__pointer { animation: la-spline-pointer-pull 1.1s both; }
@keyframes la-spline-pointer-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-spline-pointer-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-spline-pointer-low {
  0%, 24% { transform: rotate(0deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  28.3% { transform: rotate(1.04deg) scale(.991); stroke-width: 2.018; animation-timing-function: linear; }
  32.7% { transform: rotate(6.13deg) scale(.955); stroke-width: 2.095; animation-timing-function: linear; }
  37% { transform: rotate(15.77deg) scale(.911); stroke-width: 2.195; animation-timing-function: linear; }
  41.3% { transform: rotate(21.5deg) scale(.899); stroke-width: 2.226; animation-timing-function: linear; }
  45.7% { transform: rotate(23.83deg) scale(.896); stroke-width: 2.232; animation-timing-function: linear; }
  50%, 60% { transform: rotate(24.42deg) scale(.896); stroke-width: 2.233; animation-timing-function: linear; }
  62.7% { transform: rotate(15.72deg) scale(.911); stroke-width: 2.195; animation-timing-function: linear; }
  65.3% { transform: rotate(7.49deg) scale(.947); stroke-width: 2.113; animation-timing-function: linear; }
  68%, 100% { transform: rotate(0deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
}
@keyframes la-spline-pointer-high {
  0%, 24% { transform: rotate(0deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
  28.3% { transform: rotate(-1.04deg) scale(.991); stroke-width: 2.018; animation-timing-function: linear; }
  32.7% { transform: rotate(-6.13deg) scale(.955); stroke-width: 2.095; animation-timing-function: linear; }
  37% { transform: rotate(-15.77deg) scale(.911); stroke-width: 2.195; animation-timing-function: linear; }
  41.3% { transform: rotate(-21.5deg) scale(.899); stroke-width: 2.226; animation-timing-function: linear; }
  45.7% { transform: rotate(-23.83deg) scale(.896); stroke-width: 2.232; animation-timing-function: linear; }
  50%, 60% { transform: rotate(-24.42deg) scale(.896); stroke-width: 2.233; animation-timing-function: linear; }
  62.7% { transform: rotate(-15.72deg) scale(.911); stroke-width: 2.195; animation-timing-function: linear; }
  65.3% { transform: rotate(-7.49deg) scale(.947); stroke-width: 2.113; animation-timing-function: linear; }
  68%, 100% { transform: rotate(0deg) scale(1); stroke-width: 2; animation-timing-function: linear; }
}
@keyframes la-spline-pointer-pull {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20%, 24% { transform: translate(-2.24px, -2.24px); animation-timing-function: linear; }
  28.3% { transform: translate(-2.08px, -2.08px); animation-timing-function: linear; }
  32.7% { transform: translate(-1.35px, -1.35px); animation-timing-function: linear; }
  37% { transform: translate(-.07px, -.07px); animation-timing-function: linear; }
  41.3% { transform: translate(.64px, .64px); animation-timing-function: linear; }
  45.7% { transform: translate(.93px, .93px); animation-timing-function: linear; }
  50%, 64% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-spline-pointer .la-spline-pointer__curve, .la-spline-pointer .la-spline-pointer__fx-low, .la-spline-pointer .la-spline-pointer__fx-high, .la-spline-pointer .la-spline-pointer__pointer { animation: none !important; } }
`

export function SplinePointerIcon({ size = 24, animate, className, ...props }: SplinePointerIconProps) {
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
      className={`la-spline-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-spline-pointer__curve" d="M5 17A12 12 0 0 1 17 5" />
      <path className="la-spline-pointer__fx-low" d="M5 17A12 12 0 0 1 8.515 8.515" />
      <path className="la-spline-pointer__fx-high" d="M8.515 8.515A12 12 0 0 1 17 5" />
      <path className="la-spline-pointer__pointer" d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
    </svg>
  )
}

export default SplinePointerIcon
