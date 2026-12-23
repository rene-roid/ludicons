import type { SVGProps } from 'react'

export interface ArrowLeftRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Trading places: both arrows draw back, then chase each other half way round a loop, each one bending through the
// turn into the lane of the other, where they stretch out to full length. The icon looks the same after half a turn,
// so every part hands back to its own place unseen.
const css = `
.la-arrow-left-right .la-arrow-left-right__head-a { transform-box: view-box; transform-origin: 4px 7px; }
.la-arrow-left-right .la-arrow-left-right__head-b { transform-box: view-box; transform-origin: 20px 17px; }
.la-arrow-left-right .la-arrow-left-right__fx-run-a, .la-arrow-left-right .la-arrow-left-right__fx-run-b { opacity: 0; }
.la-arrow-left-right:hover .la-arrow-left-right__head-a, .la-arrow-left-right.la-on .la-arrow-left-right__head-a { animation: la-arrow-left-right-head-a 1.1s both; }
.la-arrow-left-right:hover .la-arrow-left-right__head-b, .la-arrow-left-right.la-on .la-arrow-left-right__head-b { animation: la-arrow-left-right-head-b 1.1s both; }
.la-arrow-left-right:hover .la-arrow-left-right__shaft-a, .la-arrow-left-right.la-on .la-arrow-left-right__shaft-a { animation: la-arrow-left-right-shaft-a 1.1s both; }
.la-arrow-left-right:hover .la-arrow-left-right__shaft-b, .la-arrow-left-right.la-on .la-arrow-left-right__shaft-b { animation: la-arrow-left-right-shaft-b 1.1s both; }
.la-arrow-left-right:hover .la-arrow-left-right__fx-run-a, .la-arrow-left-right.la-on .la-arrow-left-right__fx-run-a { animation: la-arrow-left-right-run 1.1s both; }
.la-arrow-left-right:hover .la-arrow-left-right__fx-run-b, .la-arrow-left-right.la-on .la-arrow-left-right__fx-run-b { animation: la-arrow-left-right-run 1.1s both; }
@keyframes la-arrow-left-right-head-a {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 23% { transform: translate(6px, 0px) rotate(0deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  25.12% { transform: translate(5.64px, 0.01px) rotate(-0.16deg) scale(0.76); stroke-width: 2.63px; }
  27.25% { transform: translate(5.1px, 0.08px) rotate(-1.06deg) scale(0.76); stroke-width: 2.63px; }
  29.38% { transform: translate(4.37px, 0.27px) rotate(-3.6deg) scale(0.76); stroke-width: 2.63px; }
  31.5% { transform: translate(3.46px, 0.7px) rotate(-9.24deg) scale(0.76); stroke-width: 2.63px; }
  33.62% { transform: translate(2.46px, 1.47px) rotate(-20.16deg) scale(0.76); stroke-width: 2.63px; }
  35.75% { transform: translate(1.56px, 2.7px) rotate(-37.47deg) scale(0.76); stroke-width: 2.63px; }
  37.88% { transform: translate(1.04px, 4.4px) rotate(-57.9deg) scale(0.76); stroke-width: 2.63px; }
  40% { transform: translate(1.19px, 6.36px) rotate(-80.58deg) scale(0.76); stroke-width: 2.63px; }
  42.12% { transform: translate(2.15px, 8.19px) rotate(-104.5deg) scale(0.76); stroke-width: 2.63px; }
  44.25% { transform: translate(3.78px, 9.48px) rotate(-128.44deg) scale(0.76); stroke-width: 2.63px; }
  46.38% { transform: translate(5.7px, 9.99px) rotate(-151.3deg) scale(0.76); stroke-width: 2.63px; }
  48.5% { transform: translate(7.53px, 10px) rotate(-169.28deg) scale(0.76); stroke-width: 2.63px; }
  50.62% { transform: translate(9.16px, 10px) rotate(-177.99deg) scale(0.76); stroke-width: 2.63px; }
  52.75% { transform: translate(10.57px, 10px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  54.88% { transform: translate(11.79px, 10px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  57% { transform: translate(12.81px, 10px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  59.12% { transform: translate(13.65px, 10px) rotate(-180deg) scale(0.79); stroke-width: 2.53px; }
  61.25% { transform: translate(14.34px, 10px) rotate(-180deg) scale(0.82); stroke-width: 2.44px; }
  63.38% { transform: translate(14.89px, 10px) rotate(-180deg) scale(0.85); stroke-width: 2.35px; }
  65.5% { transform: translate(15.32px, 10px) rotate(-180deg) scale(0.88); stroke-width: 2.27px; }
  67.62% { transform: translate(15.63px, 10px) rotate(-180deg) scale(0.91); stroke-width: 2.2px; }
  69.75% { transform: translate(15.84px, 10px) rotate(-180deg) scale(0.94); stroke-width: 2.13px; }
  71.88% { transform: translate(15.96px, 10px) rotate(-180deg) scale(0.97); stroke-width: 2.06px; }
  74% { transform: translate(16px, 10px) rotate(-180deg) scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  74.1%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-arrow-left-right-head-b {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 23% { transform: translate(-6px, 0px) rotate(0deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  25.12% { transform: translate(-5.64px, -0.01px) rotate(-0.16deg) scale(0.76); stroke-width: 2.63px; }
  27.25% { transform: translate(-5.1px, -0.08px) rotate(-1.06deg) scale(0.76); stroke-width: 2.63px; }
  29.38% { transform: translate(-4.37px, -0.27px) rotate(-3.6deg) scale(0.76); stroke-width: 2.63px; }
  31.5% { transform: translate(-3.46px, -0.7px) rotate(-9.24deg) scale(0.76); stroke-width: 2.63px; }
  33.62% { transform: translate(-2.46px, -1.47px) rotate(-20.16deg) scale(0.76); stroke-width: 2.63px; }
  35.75% { transform: translate(-1.56px, -2.7px) rotate(-37.47deg) scale(0.76); stroke-width: 2.63px; }
  37.88% { transform: translate(-1.04px, -4.4px) rotate(-57.9deg) scale(0.76); stroke-width: 2.63px; }
  40% { transform: translate(-1.19px, -6.36px) rotate(-80.58deg) scale(0.76); stroke-width: 2.63px; }
  42.12% { transform: translate(-2.15px, -8.19px) rotate(-104.5deg) scale(0.76); stroke-width: 2.63px; }
  44.25% { transform: translate(-3.78px, -9.48px) rotate(-128.44deg) scale(0.76); stroke-width: 2.63px; }
  46.38% { transform: translate(-5.7px, -9.99px) rotate(-151.3deg) scale(0.76); stroke-width: 2.63px; }
  48.5% { transform: translate(-7.53px, -10px) rotate(-169.28deg) scale(0.76); stroke-width: 2.63px; }
  50.62% { transform: translate(-9.16px, -10px) rotate(-177.99deg) scale(0.76); stroke-width: 2.63px; }
  52.75% { transform: translate(-10.57px, -10px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  54.88% { transform: translate(-11.79px, -10px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  57% { transform: translate(-12.81px, -10px) rotate(-180deg) scale(0.76); stroke-width: 2.63px; }
  59.12% { transform: translate(-13.65px, -10px) rotate(-180deg) scale(0.79); stroke-width: 2.53px; }
  61.25% { transform: translate(-14.34px, -10px) rotate(-180deg) scale(0.82); stroke-width: 2.44px; }
  63.38% { transform: translate(-14.89px, -10px) rotate(-180deg) scale(0.85); stroke-width: 2.35px; }
  65.5% { transform: translate(-15.32px, -10px) rotate(-180deg) scale(0.88); stroke-width: 2.27px; }
  67.62% { transform: translate(-15.63px, -10px) rotate(-180deg) scale(0.91); stroke-width: 2.2px; }
  69.75% { transform: translate(-15.84px, -10px) rotate(-180deg) scale(0.94); stroke-width: 2.13px; }
  71.88% { transform: translate(-15.96px, -10px) rotate(-180deg) scale(0.97); stroke-width: 2.06px; }
  74% { transform: translate(-16px, -10px) rotate(-180deg) scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  74.1%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-arrow-left-right-shaft-a {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: -0.38; animation-timing-function: steps(1, end); }
  23% { opacity: 0; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: steps(1, end); }
  74.1% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-arrow-left-right-shaft-b {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: -0.38; animation-timing-function: steps(1, end); }
  23% { opacity: 0; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: steps(1, end); }
  74.1% { opacity: 1; stroke-dasharray: 0.68 3; stroke-dashoffset: 0.05; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-arrow-left-right-run {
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
@media (prefers-reduced-motion: reduce) { .la-arrow-left-right .la-arrow-left-right__head-a, .la-arrow-left-right .la-arrow-left-right__head-b, .la-arrow-left-right .la-arrow-left-right__shaft-a, .la-arrow-left-right .la-arrow-left-right__shaft-b, .la-arrow-left-right .la-arrow-left-right__fx-run-a, .la-arrow-left-right .la-arrow-left-right__fx-run-b { animation: none !important; } }
`

export function ArrowLeftRightIcon({ size = 24, animate, className, ...props }: ArrowLeftRightIconProps) {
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
      className={`la-arrow-left-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-left-right__head-a" d="M8 3 4 7l4 4" />
      <path className="la-arrow-left-right__shaft-a" pathLength={1} d="M4 7h16" />
      <path className="la-arrow-left-right__head-b" d="m16 21 4-4-4-4" />
      <path className="la-arrow-left-right__shaft-b" pathLength={1} d="M20 17H4" />
      {/* shafts that can bend round the turn */}
      <path className="la-arrow-left-right__fx-run-a" d="M20 7L10 7A5 5 0 0 0 10 17L20 17" />
      <path className="la-arrow-left-right__fx-run-b" d="M4 17L14 17A5 5 0 0 0 14 7L4 7" />
    </svg>
  )
}

export default ArrowLeftRightIcon
