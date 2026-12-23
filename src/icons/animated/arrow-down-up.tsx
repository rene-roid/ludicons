import type { SVGProps } from 'react'

export interface ArrowDownUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trading places: both arrows draw back, then chase each other half way round a loop, each one bending through the
// turn into the lane of the other, where they stretch out to full length. The icon looks the same after half a turn,
// so every part hands back to its own place unseen.
const css = `
.la-arrow-down-up .la-arrow-down-up__head-a { transform-box: view-box; transform-origin: 7px 20px; }
.la-arrow-down-up .la-arrow-down-up__head-b { transform-box: view-box; transform-origin: 17px 4px; }
.la-arrow-down-up .la-arrow-down-up__fx-run-a, .la-arrow-down-up .la-arrow-down-up__fx-run-b { opacity: 0; }
.la-arrow-down-up:hover .la-arrow-down-up__head-a, .la-arrow-down-up.la-on .la-arrow-down-up__head-a { animation: la-arrow-down-up-head-a 1.1s both; }
.la-arrow-down-up:hover .la-arrow-down-up__head-b, .la-arrow-down-up.la-on .la-arrow-down-up__head-b { animation: la-arrow-down-up-head-b 1.1s both; }
.la-arrow-down-up:hover .la-arrow-down-up__shaft-a, .la-arrow-down-up.la-on .la-arrow-down-up__shaft-a { animation: la-arrow-down-up-shaft-a 1.1s both; }
.la-arrow-down-up:hover .la-arrow-down-up__shaft-b, .la-arrow-down-up.la-on .la-arrow-down-up__shaft-b { animation: la-arrow-down-up-shaft-b 1.1s both; }
.la-arrow-down-up:hover .la-arrow-down-up__fx-run-a, .la-arrow-down-up.la-on .la-arrow-down-up__fx-run-a { animation: la-arrow-down-up-run 1.1s both; }
.la-arrow-down-up:hover .la-arrow-down-up__fx-run-b, .la-arrow-down-up.la-on .la-arrow-down-up__fx-run-b { animation: la-arrow-down-up-run 1.1s both; }
@keyframes la-arrow-down-up-head-a {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 23% { transform: translate(0px, -6px) rotate(0deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  25.12% { transform: translate(0.01px, -5.64px) rotate(-0.16deg) scale(0.76); stroke-width: 2.63px; }
  27.25% { transform: translate(0.08px, -5.1px) rotate(-1.06deg) scale(0.76); stroke-width: 2.63px; }
  29.38% { transform: translate(0.27px, -4.37px) rotate(-3.6deg) scale(0.76); stroke-width: 2.63px; }
  31.5% { transform: translate(0.7px, -3.46px) rotate(-9.24deg) scale(0.76); stroke-width: 2.63px; }
  33.62% { transform: translate(1.47px, -2.46px) rotate(-20.16deg) scale(0.76); stroke-width: 2.63px; }
  35.75% { transform: translate(2.7px, -1.56px) rotate(-37.47deg) scale(0.76); stroke-width: 2.63px; }
  37.88% { transform: translate(4.4px, -1.04px) rotate(-57.9deg) scale(0.76); stroke-width: 2.63px; }
  40% { transform: translate(6.36px, -1.19px) rotate(-80.58deg) scale(0.76); stroke-width: 2.63px; }
  42.12% { transform: translate(8.19px, -2.15px) rotate(-104.5deg) scale(0.76); stroke-width: 2.63px; }
  44.25% { transform: translate(9.48px, -3.78px) rotate(-128.44deg) scale(0.76); stroke-width: 2.63px; }
  46.38% { transform: translate(9.99px, -5.7px) rotate(-151.3deg) scale(0.76); stroke-width: 2.63px; }
  48.5% { transform: translate(10px, -7.53px) rotate(-169.28deg) scale(0.76); stroke-width: 2.63px; }
  50.62% { transform: translate(10px, -9.16px) rotate(-177.99deg) scale(0.76); stroke-width: 2.63px; }
  52.75% { transform: translate(10px, -10.57px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  54.88% { transform: translate(10px, -11.79px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  57% { transform: translate(10px, -12.81px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  59.12% { transform: translate(10px, -13.65px) rotate(-180deg) scale(0.79); stroke-width: 2.53px; }
  61.25% { transform: translate(10px, -14.34px) rotate(-180deg) scale(0.82); stroke-width: 2.44px; }
  63.38% { transform: translate(10px, -14.89px) rotate(-180deg) scale(0.85); stroke-width: 2.35px; }
  65.5% { transform: translate(10px, -15.32px) rotate(-180deg) scale(0.88); stroke-width: 2.27px; }
  67.62% { transform: translate(10px, -15.63px) rotate(-180deg) scale(0.91); stroke-width: 2.2px; }
  69.75% { transform: translate(10px, -15.84px) rotate(-180deg) scale(0.94); stroke-width: 2.13px; }
  71.88% { transform: translate(10px, -15.96px) rotate(-180deg) scale(0.97); stroke-width: 2.06px; }
  74% { transform: translate(10px, -16px) rotate(-180deg) scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  74.1%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-arrow-down-up-head-b {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 23% { transform: translate(0px, 6px) rotate(0deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  25.12% { transform: translate(-0.01px, 5.64px) rotate(-0.16deg) scale(0.76); stroke-width: 2.63px; }
  27.25% { transform: translate(-0.08px, 5.1px) rotate(-1.06deg) scale(0.76); stroke-width: 2.63px; }
  29.38% { transform: translate(-0.27px, 4.37px) rotate(-3.6deg) scale(0.76); stroke-width: 2.63px; }
  31.5% { transform: translate(-0.7px, 3.46px) rotate(-9.24deg) scale(0.76); stroke-width: 2.63px; }
  33.62% { transform: translate(-1.47px, 2.46px) rotate(-20.16deg) scale(0.76); stroke-width: 2.63px; }
  35.75% { transform: translate(-2.7px, 1.56px) rotate(-37.47deg) scale(0.76); stroke-width: 2.63px; }
  37.88% { transform: translate(-4.4px, 1.04px) rotate(-57.9deg) scale(0.76); stroke-width: 2.63px; }
  40% { transform: translate(-6.36px, 1.19px) rotate(-80.58deg) scale(0.76); stroke-width: 2.63px; }
  42.12% { transform: translate(-8.19px, 2.15px) rotate(-104.5deg) scale(0.76); stroke-width: 2.63px; }
  44.25% { transform: translate(-9.48px, 3.78px) rotate(-128.44deg) scale(0.76); stroke-width: 2.63px; }
  46.38% { transform: translate(-9.99px, 5.7px) rotate(-151.3deg) scale(0.76); stroke-width: 2.63px; }
  48.5% { transform: translate(-10px, 7.53px) rotate(-169.28deg) scale(0.76); stroke-width: 2.63px; }
  50.62% { transform: translate(-10px, 9.16px) rotate(-177.99deg) scale(0.76); stroke-width: 2.63px; }
  52.75% { transform: translate(-10px, 10.57px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  54.88% { transform: translate(-10px, 11.79px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  57% { transform: translate(-10px, 12.81px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  59.12% { transform: translate(-10px, 13.65px) rotate(-180deg) scale(0.79); stroke-width: 2.53px; }
  61.25% { transform: translate(-10px, 14.34px) rotate(-180deg) scale(0.82); stroke-width: 2.44px; }
  63.38% { transform: translate(-10px, 14.89px) rotate(-180deg) scale(0.85); stroke-width: 2.35px; }
  65.5% { transform: translate(-10px, 15.32px) rotate(-180deg) scale(0.88); stroke-width: 2.27px; }
  67.62% { transform: translate(-10px, 15.63px) rotate(-180deg) scale(0.91); stroke-width: 2.2px; }
  69.75% { transform: translate(-10px, 15.84px) rotate(-180deg) scale(0.94); stroke-width: 2.13px; }
  71.88% { transform: translate(-10px, 15.96px) rotate(-180deg) scale(0.97); stroke-width: 2.06px; }
  74% { transform: translate(-10px, 16px) rotate(-180deg) scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  74.1%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-arrow-down-up-shaft-a {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: -0.38; animation-timing-function: steps(1, end); }
  23% { opacity: 0; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: steps(1, end); }
  74.1% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-arrow-down-up-shaft-b {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: -0.38; animation-timing-function: steps(1, end); }
  23% { opacity: 0; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: steps(1, end); }
  74.1% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-arrow-down-up-run {
  0%, 20% { opacity: 0; stroke-dasharray: 10 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  25.12% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -0.36; }
  27.25% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -0.9; }
  29.38% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -1.66; }
  31.5% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -2.67; }
  33.62% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -3.94; }
  35.75% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -5.47; }
  37.88% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -7.25; }
  40% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -9.23; }
  42.12% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -11.32; }
  44.25% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -13.41; }
  46.38% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -15.4; }
  48.5% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -17.23; }
  50.62% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -18.86; }
  52.75% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -20.28; }
  54.88% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -21.49; }
  57% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -22.51; }
  59.12% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -23.36; }
  61.25% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -24.05; }
  63.38% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -24.6; }
  65.5% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -25.03; }
  67.62% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -25.34; }
  69.75% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -25.55; }
  71.88% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -25.67; }
  74% { opacity: 1; stroke-dasharray: 10 60; stroke-dashoffset: -25.71; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; stroke-dasharray: 10 60; stroke-dashoffset: -25.71; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-up .la-arrow-down-up__head-a, .la-arrow-down-up .la-arrow-down-up__head-b, .la-arrow-down-up .la-arrow-down-up__shaft-a, .la-arrow-down-up .la-arrow-down-up__shaft-b, .la-arrow-down-up .la-arrow-down-up__fx-run-a, .la-arrow-down-up .la-arrow-down-up__fx-run-b { animation: none !important; } }
`

export function ArrowDownUpIcon({ size = 24, animate, className, ...props }: ArrowDownUpIconProps) {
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
      className={`la-arrow-down-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-down-up__head-a" d="m3 16 4 4 4-4" />
      <path className="la-arrow-down-up__shaft-a" pathLength={1} d="M7 20V4" />
      <path className="la-arrow-down-up__head-b" d="m21 8-4-4-4 4" />
      <path className="la-arrow-down-up__shaft-b" pathLength={1} d="M17 4v16" />
      {/* shafts that can bend round the turn */}
      <path className="la-arrow-down-up__fx-run-a" d="M7 4L7 14A5 5 0 0 0 17 14L17 4" />
      <path className="la-arrow-down-up__fx-run-b" d="M17 20L17 10A5 5 0 0 0 7 10L7 20" />
    </svg>
  )
}

export default ArrowDownUpIcon
