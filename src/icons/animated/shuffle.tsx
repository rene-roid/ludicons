import type { SVGProps } from 'react'

export interface ShuffleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shuffled: both arrows are drawn back along their lanes to the left, where they wait one above the other, small enough not to touch; then the top one dives
// to the bottom lane and the bottom one shoots up over it to the top lane, so the two swap places as they cross.
// The heads ride the lanes (positions sampled along the paths, turning with them) and the lines follow with dashes on the same
// stops; the bit of the lower lane missing under the crossing is an __fx- stand-in shown only while the upper line is away.
const css = `
.la-shuffle__up { transform-box: view-box; transform-origin: 22px 6px; }
.la-shuffle__down { transform-box: view-box; transform-origin: 22px 18px; }
.la-shuffle__fx-gate, .la-shuffle__fx-mid { opacity: 0; }
.la-shuffle:hover .la-shuffle__up, .la-shuffle.la-on .la-shuffle__up { animation: la-shuffle-up 1.1s both; }
.la-shuffle:hover .la-shuffle__down, .la-shuffle.la-on .la-shuffle__down { animation: la-shuffle-down 1.1s both; }
.la-shuffle:hover .la-shuffle__over, .la-shuffle.la-on .la-shuffle__over { animation: la-shuffle-over 1.1s both; }
.la-shuffle:hover .la-shuffle__in, .la-shuffle.la-on .la-shuffle__in { animation: la-shuffle-in 1.1s both; }
.la-shuffle:hover .la-shuffle__out, .la-shuffle.la-on .la-shuffle__out { animation: la-shuffle-out 1.1s both; }
.la-shuffle:hover .la-shuffle__fx-mid, .la-shuffle.la-on .la-shuffle__fx-mid { animation: la-shuffle-mid 1.1s both; }
.la-shuffle:hover .la-shuffle__fx-gate, .la-shuffle.la-on .la-shuffle__fx-gate { animation: la-shuffle-gate 1.1s steps(1, end) both; }
@keyframes la-shuffle-up {
  0% { transform: none; animation-timing-function: linear; }
  2.1% { transform: translate(-0.584px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  4.2% { transform: translate(-2.168px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  6.3% { transform: translate(-4.504px, 0px) rotate(-0.043deg) scale(1); animation-timing-function: linear; }
  8.4% { transform: translate(-7.314px, 0.222px) rotate(-27.778deg) scale(1); animation-timing-function: linear; }
  10.5% { transform: translate(-9.59px, 2.2px) rotate(-57.618deg) scale(1); animation-timing-function: linear; }
  12.6% { transform: translate(-11.243px, 4.806px) rotate(-57.618deg) scale(1); animation-timing-function: linear; }
  14.7% { transform: translate(-12.761px, 7.2px) rotate(-57.618deg) scale(1); animation-timing-function: linear; }
  16.8% { transform: translate(-14.012px, 9.172px) rotate(-26.951deg) scale(0.868); animation-timing-function: linear; }
  18.9% { transform: translate(-14.877px, 10.499px) rotate(-1.977deg) scale(0.762); animation-timing-function: linear; }
  21% { transform: translate(-15.273px, 10.927px) rotate(0deg) scale(0.75); animation-timing-function: linear; }
  56% { transform: translate(-15.273px, 10.927px) rotate(0deg) scale(0.75); animation-timing-function: linear; }
  58.7% { transform: translate(-15.213px, 10.869px) rotate(-0.036deg) scale(0.75); animation-timing-function: linear; }
  61.4% { transform: translate(-14.825px, 10.434px) rotate(-2.618deg) scale(0.765); animation-timing-function: linear; }
  64.1% { transform: translate(-13.967px, 9.102px) rotate(-28.659deg) scale(0.875); animation-timing-function: linear; }
  66.8% { transform: translate(-12.315px, 6.496px) rotate(-57.618deg) scale(1); animation-timing-function: linear; }
  69.5% { transform: translate(-9.59px, 2.2px) rotate(-57.618deg) scale(1); animation-timing-function: linear; }
  72.2% { transform: translate(-5.338px, 0px) rotate(-3.139deg) scale(1); animation-timing-function: linear; }
  74.9% { transform: translate(-2.252px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  77.6% { transform: translate(-0.667px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  80.3% { transform: translate(-0.083px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  83% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-shuffle-down {
  0% { transform: none; animation-timing-function: linear; }
  11% { transform: none; animation-timing-function: linear; }
  13.2% { transform: translate(-0.584px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  15.4% { transform: translate(-2.169px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  17.6% { transform: translate(-4.504px, 0px) rotate(0.041deg) scale(1); animation-timing-function: linear; }
  19.8% { transform: translate(-7.316px, -0.223px) rotate(27.797deg) scale(1); animation-timing-function: linear; }
  22% { transform: translate(-9.636px, -2.17px) rotate(56.305deg) scale(1); animation-timing-function: linear; }
  24.2% { transform: translate(-11.284px, -4.779px) rotate(57.944deg) scale(1); animation-timing-function: linear; }
  26.4% { transform: translate(-12.789px, -7.182px) rotate(57.944deg) scale(1); animation-timing-function: linear; }
  28.6% { transform: translate(-14.028px, -9.162px) rotate(27.249deg) scale(0.868); animation-timing-function: linear; }
  30.8% { transform: translate(-14.877px, -10.499px) rotate(1.972deg) scale(0.762); animation-timing-function: linear; }
  33% { transform: translate(-15.274px, -10.926px) rotate(0deg) scale(0.75); animation-timing-function: linear; }
  38% { transform: translate(-15.274px, -10.926px) rotate(0deg) scale(0.75); animation-timing-function: linear; }
  40.5% { transform: translate(-15.213px, -10.869px) rotate(0.036deg) scale(0.75); animation-timing-function: linear; }
  43% { transform: translate(-14.826px, -10.433px) rotate(2.612deg) scale(0.765); animation-timing-function: linear; }
  45.5% { transform: translate(-13.984px, -9.091px) rotate(28.983deg) scale(0.875); animation-timing-function: linear; }
  48% { transform: translate(-12.346px, -6.475px) rotate(57.944deg) scale(1); animation-timing-function: linear; }
  50.5% { transform: translate(-9.636px, -2.17px) rotate(56.305deg) scale(1); animation-timing-function: linear; }
  53% { transform: translate(-5.339px, 0px) rotate(3.148deg) scale(1); animation-timing-function: linear; }
  55.5% { transform: translate(-2.252px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  58% { transform: translate(-0.667px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  60.5% { transform: translate(-0.083px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  63% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-shuffle-over {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  2.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.073; animation-timing-function: linear; }
  4.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.134; animation-timing-function: linear; }
  6.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.224; animation-timing-function: linear; }
  8.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.334; animation-timing-function: linear; }
  10.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.453; animation-timing-function: linear; }
  12.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.573; animation-timing-function: linear; }
  14.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.682; animation-timing-function: linear; }
  16.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.773; animation-timing-function: linear; }
  18.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.834; animation-timing-function: linear; }
  21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.857; animation-timing-function: linear; }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.857; animation-timing-function: linear; }
  58.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.853; animation-timing-function: linear; }
  61.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.831; animation-timing-function: linear; }
  64.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.769; animation-timing-function: linear; }
  66.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.65; animation-timing-function: linear; }
  69.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.453; animation-timing-function: linear; }
  72.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.256; animation-timing-function: linear; }
  74.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.137; animation-timing-function: linear; }
  77.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.076; animation-timing-function: linear; }
  80.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.053; animation-timing-function: linear; }
  83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shuffle-in {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  15.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  24.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  26.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  28.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  30.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.18; animation-timing-function: linear; }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.271; animation-timing-function: linear; }
  38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.271; animation-timing-function: linear; }
  40.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.258; animation-timing-function: linear; }
  43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.167; animation-timing-function: linear; }
  45.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  50.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  55.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shuffle-out {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.105; animation-timing-function: linear; }
  15.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.256; animation-timing-function: linear; }
  17.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.478; animation-timing-function: linear; }
  19.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.747; animation-timing-function: linear; }
  22% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: linear; }
  24.2% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  26.4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  28.6% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  30.8% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  33% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  40.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  43% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  45.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: linear; }
  50.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: linear; }
  53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.557; animation-timing-function: linear; }
  55.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.264; animation-timing-function: linear; }
  58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.113; animation-timing-function: linear; }
  60.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.058; animation-timing-function: linear; }
  63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shuffle-mid {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  15.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.038; animation-timing-function: linear; }
  24.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.385; animation-timing-function: linear; }
  26.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.703; animation-timing-function: linear; }
  28.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.965; animation-timing-function: linear; }
  30.8% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  33% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  40.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  43% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  45.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.956; animation-timing-function: linear; }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.61; animation-timing-function: linear; }
  50.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.038; animation-timing-function: linear; }
  53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  55.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shuffle-gate {
  0% { opacity: 0; }
  12.201% { opacity: 1; }
  68.173%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shuffle .la-shuffle__up, .la-shuffle .la-shuffle__down, .la-shuffle .la-shuffle__over, .la-shuffle .la-shuffle__in, .la-shuffle .la-shuffle__out, .la-shuffle .la-shuffle__fx-mid, .la-shuffle .la-shuffle__fx-gate { animation: none !important; } }
`

export function ShuffleIcon({ size = 24, animate, className, ...props }: ShuffleIconProps) {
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
      className={`la-shuffle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shuffle__down" d="m18 14 4 4-4 4" />
      <path className="la-shuffle__up" d="m18 2 4 4-4 4" />
      <path className="la-shuffle__over" pathLength={1} d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" />
      <path className="la-shuffle__in" pathLength={1} d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
      <path className="la-shuffle__out" pathLength={1} d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
      <g className="la-shuffle__fx-gate">
        <path className="la-shuffle__fx-mid" pathLength={1} d="M7.572 8.2 12.3 15.75" />
      </g>
    </svg>
  )
}

export default ShuffleIcon
