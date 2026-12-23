import type { SVGProps } from 'react'

export interface FeatherIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Light as a feather: a puff of air whisks it up into the sky, and it comes floating back down like a falling leaf,
// swinging from side to side in smaller and smaller arcs until it lands without a sound.
const css = `
.la-feather { overflow: visible; }
.la-feather .la-feather__fx-puff { opacity: 0; }
.la-feather .la-feather__feather { transform-box: view-box; transform-origin: 12px 12px; }
.la-feather:hover .la-feather__feather, .la-feather.la-on .la-feather__feather { animation: la-feather-feather 1.2s both; }
.la-feather:hover .la-feather__fx-puff, .la-feather.la-on .la-feather__fx-puff { animation: la-feather-fx-puff 1.2s both; }
@keyframes la-feather-feather {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6% { opacity: 1; transform: translateY(1px) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translate(0.00px, -15.00px) rotate(22.0deg); animation-timing-function: linear; }
  22.64% { opacity: 1; transform: translate(-2.09px, -14.58px) rotate(30.4deg); animation-timing-function: linear; }
  25.29% { opacity: 1; transform: translate(-3.85px, -14.40px) rotate(36.9deg); animation-timing-function: linear; }
  27.93% { opacity: 1; transform: translate(-5.08px, -14.27px) rotate(40.5deg); animation-timing-function: linear; }
  30.57% { opacity: 1; transform: translate(-5.69px, -13.96px) rotate(40.7deg); animation-timing-function: linear; }
  33.21% { opacity: 1; transform: translate(-5.63px, -13.38px) rotate(37.2deg); animation-timing-function: linear; }
  35.86% { opacity: 1; transform: translate(-4.95px, -12.53px) rotate(30.3deg); animation-timing-function: linear; }
  38.5% { opacity: 1; transform: translate(-3.76px, -11.53px) rotate(20.7deg); animation-timing-function: linear; }
  41.14% { opacity: 1; transform: translate(-2.23px, -10.57px) rotate(12.3deg); animation-timing-function: linear; }
  43.79% { opacity: 1; transform: translate(-0.55px, -9.81px) rotate(3.1deg); animation-timing-function: linear; }
  46.43% { opacity: 1; transform: translate(1.06px, -9.28px) rotate(-5.8deg); animation-timing-function: linear; }
  49.07% { opacity: 1; transform: translate(2.44px, -8.94px) rotate(-13.4deg); animation-timing-function: linear; }
  51.71% { opacity: 1; transform: translate(3.43px, -8.66px) rotate(-18.9deg); animation-timing-function: linear; }
  54.36% { opacity: 1; transform: translate(3.96px, -8.31px) rotate(-21.8deg); animation-timing-function: linear; }
  57% { opacity: 1; transform: translate(4.00px, -7.80px) rotate(-22.0deg); animation-timing-function: linear; }
  59.64% { opacity: 1; transform: translate(3.59px, -7.11px) rotate(-19.7deg); animation-timing-function: linear; }
  62.29% { opacity: 1; transform: translate(2.81px, -6.33px) rotate(-15.4deg); animation-timing-function: linear; }
  64.93% { opacity: 1; transform: translate(1.80px, -5.55px) rotate(-9.9deg); animation-timing-function: linear; }
  67.57% { opacity: 1; transform: translate(0.70px, -4.86px) rotate(-3.9deg); animation-timing-function: linear; }
  70.21% { opacity: 1; transform: translate(-0.33px, -4.31px) rotate(1.8deg); animation-timing-function: linear; }
  72.86% { opacity: 1; transform: translate(-1.17px, -3.87px) rotate(6.5deg); animation-timing-function: linear; }
  75.5% { opacity: 1; transform: translate(-1.74px, -3.46px) rotate(9.6deg); animation-timing-function: linear; }
  78.14% { opacity: 1; transform: translate(-1.99px, -3.03px) rotate(11.0deg); animation-timing-function: linear; }
  80.79% { opacity: 1; transform: translate(-1.93px, -2.54px) rotate(10.6deg); animation-timing-function: linear; }
  83.43% { opacity: 1; transform: translate(-1.62px, -1.98px) rotate(8.9deg); animation-timing-function: linear; }
  86.07% { opacity: 1; transform: translate(-1.15px, -1.41px) rotate(6.3deg); animation-timing-function: linear; }
  88.71% { opacity: 1; transform: translate(-0.64px, -0.87px) rotate(3.5deg); animation-timing-function: linear; }
  91.36% { opacity: 1; transform: translate(-0.21px, -0.39px) rotate(1.1deg); animation-timing-function: linear; }
  94% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-feather-fx-puff {
  0% { opacity: 0; stroke-dasharray: .3 2; stroke-dashoffset: .3; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: .1; animation-timing-function: ease-out; }
  28% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: -.7; animation-timing-function: steps(1, end); }
  28.1% { opacity: 0; stroke-dasharray: .3 2; stroke-dashoffset: -.75; }
  100% { opacity: 0; stroke-dasharray: .3 2; stroke-dashoffset: -.75; }
}
@media (prefers-reduced-motion: reduce) { .la-feather .la-feather__feather, .la-feather .la-feather__fx-puff { animation: none !important; } }
`

export function FeatherIcon({ size = 24, animate, className, ...props }: FeatherIconProps) {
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
      className={`la-feather${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-feather__fx-puff" pathLength={1} d="M6.5 22V10" />
      <path className="la-feather__fx-puff" pathLength={1} d="M12 22V8" />
      <path className="la-feather__fx-puff" pathLength={1} d="M17.5 22V10" />
      <g className="la-feather__feather">
        <path d="M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z" />
        <path d="M16 8 2 22" />
        <path d="M17.488 15H9" />
      </g>
    </svg>
  )
}

export default FeatherIcon
