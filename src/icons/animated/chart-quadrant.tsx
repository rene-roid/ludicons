import type { SVGProps } from 'react'

export interface ChartQuadrantIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything moves up a quadrant: the dividers wind back and swing a quarter turn like a revolving door, carrying each item round
// (drawn in a little so it clears the axes) into the next quadrant, where it takes the place of the one before it, so the chart ends exactly as it began.
const css = `
.la-chart-quadrant .la-chart-quadrant__v, .la-chart-quadrant .la-chart-quadrant__h, .la-chart-quadrant .la-chart-quadrant__tl, .la-chart-quadrant .la-chart-quadrant__tr, .la-chart-quadrant .la-chart-quadrant__br, .la-chart-quadrant .la-chart-quadrant__bl { transform-box: view-box; transform-origin: 13px 12px; }
.la-chart-quadrant:hover .la-chart-quadrant__v, .la-chart-quadrant.la-on .la-chart-quadrant__v { animation: la-chart-quadrant-door-v 1s linear both; }
.la-chart-quadrant:hover .la-chart-quadrant__h, .la-chart-quadrant.la-on .la-chart-quadrant__h { animation: la-chart-quadrant-door-h 1s linear both; }
.la-chart-quadrant:hover .la-chart-quadrant__tl, .la-chart-quadrant.la-on .la-chart-quadrant__tl { animation: la-chart-quadrant-item-tl 1s linear both; }
.la-chart-quadrant:hover .la-chart-quadrant__tr, .la-chart-quadrant.la-on .la-chart-quadrant__tr { animation: la-chart-quadrant-item-tr 1s linear both; }
.la-chart-quadrant:hover .la-chart-quadrant__br, .la-chart-quadrant.la-on .la-chart-quadrant__br { animation: la-chart-quadrant-item-br 1s linear both; }
.la-chart-quadrant:hover .la-chart-quadrant__bl, .la-chart-quadrant.la-on .la-chart-quadrant__bl { animation: la-chart-quadrant-item-bl 1s linear both; }
@keyframes la-chart-quadrant-door-v {
  0% { transform: none; }
  4% { transform: translateX(0px) rotate(-1.08deg); }
  8% { transform: translateX(0px) rotate(-4.5deg); }
  12% { transform: translateX(0px) rotate(-7.92deg); }
  16% { transform: translateX(0px) rotate(-9deg); }
  20% { transform: translateX(0px) rotate(-8.48deg); }
  24% { transform: translateX(0px) rotate(-6.73deg); }
  28% { transform: translateX(0px) rotate(-3.37deg); }
  32% { transform: translateX(-0.02px) rotate(2.1deg); }
  36% { transform: translateX(-0.11px) rotate(10.21deg); }
  40% { transform: translateX(-0.23px) rotate(21.13deg); }
  44% { transform: translateX(-0.38px) rotate(33.88deg); }
  48% { transform: translateX(-0.52px) rotate(46.43deg); }
  52% { transform: translateX(-0.64px) rotate(57.23deg); }
  56% { transform: translateX(-0.73px) rotate(65.92deg); }
  60% { transform: translateX(-0.81px) rotate(72.72deg); }
  64% { transform: translateX(-0.87px) rotate(77.96deg); }
  68% { transform: translateX(-0.91px) rotate(81.96deg); }
  72% { transform: translateX(-0.94px) rotate(84.95deg); }
  76% { transform: translateX(-0.97px) rotate(87.12deg); }
  80% { transform: translateX(-0.98px) rotate(88.61deg); }
  84% { transform: translateX(-0.99px) rotate(89.52deg); }
  88% { transform: translateX(-1px) rotate(89.95deg); }
  90% { transform: translateX(-1px) rotate(90deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-quadrant-door-h {
  0% { transform: none; }
  4% { transform: translateY(0px) rotate(-1.08deg); }
  8% { transform: translateY(0px) rotate(-4.5deg); }
  12% { transform: translateY(0px) rotate(-7.92deg); }
  16% { transform: translateY(0px) rotate(-9deg); }
  20% { transform: translateY(0px) rotate(-8.48deg); }
  24% { transform: translateY(0px) rotate(-6.73deg); }
  28% { transform: translateY(0px) rotate(-3.37deg); }
  32% { transform: translateY(0.02px) rotate(2.1deg); }
  36% { transform: translateY(0.11px) rotate(10.21deg); }
  40% { transform: translateY(0.23px) rotate(21.13deg); }
  44% { transform: translateY(0.38px) rotate(33.88deg); }
  48% { transform: translateY(0.52px) rotate(46.43deg); }
  52% { transform: translateY(0.64px) rotate(57.23deg); }
  56% { transform: translateY(0.73px) rotate(65.92deg); }
  60% { transform: translateY(0.81px) rotate(72.72deg); }
  64% { transform: translateY(0.87px) rotate(77.96deg); }
  68% { transform: translateY(0.91px) rotate(81.96deg); }
  72% { transform: translateY(0.94px) rotate(84.95deg); }
  76% { transform: translateY(0.97px) rotate(87.12deg); }
  80% { transform: translateY(0.98px) rotate(88.61deg); }
  84% { transform: translateY(0.99px) rotate(89.52deg); }
  88% { transform: translateY(1px) rotate(89.95deg); }
  90% { transform: translateY(1px) rotate(90deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-quadrant-item-tl {
  0% { transform: none; }
  4% { transform: rotate(-1.03deg) translate(0px, 0px); }
  8% { transform: rotate(-4.27deg) translate(0px, 0px); }
  12% { transform: rotate(-7.51deg) translate(0px, 0px); }
  16% { transform: rotate(-8.54deg) translate(0px, 0px); }
  20% { transform: rotate(-8.05deg) translate(0px, 0px); }
  24% { transform: rotate(-6.39deg) translate(0px, 0px); }
  28% { transform: rotate(-3.2deg) translate(0px, 0px); }
  32% { transform: rotate(1.99deg) translate(-0.01px, 0px); }
  36% { transform: rotate(9.69deg) translate(0.13px, 0.1px); }
  40% { transform: rotate(20.06deg) translate(0.59px, 0.48px); }
  44% { transform: rotate(32.15deg) translate(1.16px, 0.95px); }
  48% { transform: rotate(44.06deg) translate(1.3px, 1.07px); }
  52% { transform: rotate(54.31deg) translate(0.95px, 0.78px); }
  56% { transform: rotate(62.56deg) translate(0.45px, 0.37px); }
  60% { transform: rotate(69.01deg) translate(0.02px, 0.02px); }
  64% { transform: rotate(73.98deg) translate(-0.27px, -0.22px); }
  68% { transform: rotate(77.77deg) translate(-0.44px, -0.36px); }
  72% { transform: rotate(80.61deg) translate(-0.53px, -0.44px); }
  76% { transform: rotate(82.67deg) translate(-0.58px, -0.48px); }
  80% { transform: rotate(84.09deg) translate(-0.61px, -0.5px); }
  84% { transform: rotate(84.95deg) translate(-0.61px, -0.5px); }
  88% { transform: rotate(85.36deg) translate(-0.62px, -0.51px); }
  90% { transform: rotate(85.41deg) translate(-0.62px, -0.51px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-quadrant-item-tr {
  0% { transform: none; }
  4% { transform: rotate(-1.08deg) translate(0px, 0px); }
  8% { transform: rotate(-4.5deg) translate(0px, 0px); }
  12% { transform: rotate(-7.92deg) translate(0px, 0px); }
  16% { transform: rotate(-9deg) translate(0px, 0px); }
  20% { transform: rotate(-8.48deg) translate(0px, 0px); }
  24% { transform: rotate(-6.73deg) translate(0px, 0px); }
  28% { transform: rotate(-3.37deg) translate(0px, 0px); }
  32% { transform: rotate(2.1deg) translate(-0.01px, 0.01px); }
  36% { transform: rotate(10.21deg) translate(-0.15px, 0.21px); }
  40% { transform: rotate(21.13deg) translate(-0.54px, 0.78px); }
  44% { transform: rotate(33.88deg) translate(-1.02px, 1.48px); }
  48% { transform: rotate(46.43deg) translate(-1.19px, 1.72px); }
  52% { transform: rotate(57.23deg) translate(-0.99px, 1.43px); }
  56% { transform: rotate(65.92deg) translate(-0.66px, 0.96px); }
  60% { transform: rotate(72.72deg) translate(-0.38px, 0.56px); }
  64% { transform: rotate(77.96deg) translate(-0.2px, 0.29px); }
  68% { transform: rotate(81.96deg) translate(-0.09px, 0.13px); }
  72% { transform: rotate(84.95deg) translate(-0.04px, 0.05px); }
  76% { transform: rotate(87.12deg) translate(-0.01px, 0.02px); }
  80% { transform: rotate(88.61deg) translate(0px, 0px); }
  84% { transform: rotate(89.52deg) translate(0px, 0px); }
  88% { transform: rotate(89.95deg) translate(0px, 0px); }
  90% { transform: rotate(90deg) translate(0px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-quadrant-item-br {
  0% { transform: none; }
  4% { transform: rotate(-1.27deg) translate(0px, 0px); }
  8% { transform: rotate(-5.3deg) translate(0px, 0px); }
  12% { transform: rotate(-9.33deg) translate(0px, 0px); }
  16% { transform: rotate(-10.6deg) translate(0px, 0px); }
  20% { transform: rotate(-9.99deg) translate(0px, 0px); }
  24% { transform: rotate(-7.93deg) translate(0px, 0px); }
  28% { transform: rotate(-3.97deg) translate(0px, 0px); }
  32% { transform: rotate(2.47deg) translate(-0.02px, -0.02px); }
  36% { transform: rotate(12.03deg) translate(-0.28px, -0.2px); }
  40% { transform: rotate(24.9deg) translate(-0.94px, -0.65px); }
  44% { transform: rotate(39.91deg) translate(-1.73px, -1.2px); }
  48% { transform: rotate(54.69deg) translate(-2.06px, -1.43px); }
  52% { transform: rotate(67.42deg) translate(-1.85px, -1.28px); }
  56% { transform: rotate(77.66deg) translate(-1.44px, -1px); }
  60% { transform: rotate(85.66deg) translate(-1.09px, -0.75px); }
  64% { transform: rotate(91.83deg) translate(-0.86px, -0.59px); }
  68% { transform: rotate(96.54deg) translate(-0.73px, -0.51px); }
  72% { transform: rotate(100.07deg) translate(-0.67px, -0.47px); }
  76% { transform: rotate(102.62deg) translate(-0.65px, -0.45px); }
  80% { transform: rotate(104.38deg) translate(-0.65px, -0.45px); }
  84% { transform: rotate(105.46deg) translate(-0.65px, -0.45px); }
  88% { transform: rotate(105.96deg) translate(-0.66px, -0.45px); }
  90% { transform: rotate(106.02deg) translate(-0.66px, -0.46px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chart-quadrant-item-bl {
  0% { transform: none; }
  4% { transform: rotate(-0.94deg) translate(0px, 0px); }
  8% { transform: rotate(-3.93deg) translate(0px, 0px); }
  12% { transform: rotate(-6.91deg) translate(0px, 0px); }
  16% { transform: rotate(-7.86deg) translate(0px, 0px); }
  20% { transform: rotate(-7.41deg) translate(0px, 0px); }
  24% { transform: rotate(-5.88deg) translate(0px, 0px); }
  28% { transform: rotate(-2.94deg) translate(0px, 0px); }
  32% { transform: rotate(1.83deg) translate(0.01px, -0.01px); }
  36% { transform: rotate(8.92deg) translate(0.2px, -0.16px); }
  40% { transform: rotate(18.45deg) translate(0.74px, -0.6px); }
  44% { transform: rotate(29.58deg) translate(1.39px, -1.14px); }
  48% { transform: rotate(40.53deg) translate(1.62px, -1.33px); }
  52% { transform: rotate(49.97deg) translate(1.35px, -1.1px); }
  56% { transform: rotate(57.56deg) translate(0.9px, -0.74px); }
  60% { transform: rotate(63.49deg) translate(0.52px, -0.43px); }
  64% { transform: rotate(68.07deg) translate(0.27px, -0.22px); }
  68% { transform: rotate(71.56deg) translate(0.12px, -0.1px); }
  72% { transform: rotate(74.17deg) translate(0.05px, -0.04px); }
  76% { transform: rotate(76.06deg) translate(0.02px, -0.01px); }
  80% { transform: rotate(77.36deg) translate(0px, 0px); }
  84% { transform: rotate(78.16deg) translate(0px, 0px); }
  88% { transform: rotate(78.53deg) translate(0px, 0px); }
  90% { transform: rotate(78.58deg) translate(0px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-quadrant .la-chart-quadrant__v, .la-chart-quadrant .la-chart-quadrant__h, .la-chart-quadrant .la-chart-quadrant__tl, .la-chart-quadrant .la-chart-quadrant__tr, .la-chart-quadrant .la-chart-quadrant__br, .la-chart-quadrant .la-chart-quadrant__bl { animation: none !important; } }
`

export function ChartQuadrantIcon({ size = 24, animate, className, ...props }: ChartQuadrantIconProps) {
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
      className={`la-chart-quadrant${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-quadrant__v" d="M13 3v18" />
      <path className="la-chart-quadrant__h" d="M3 12h18" />
      <circle className="la-chart-quadrant__tl" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <circle className="la-chart-quadrant__tr" cx="17.5" cy="5.5" r=".5" fill="currentColor" />
      <circle className="la-chart-quadrant__br" cx="19.5" cy="16.5" r=".5" fill="currentColor" />
      <circle className="la-chart-quadrant__bl" cx="7.5" cy="16.5" r=".5" fill="currentColor" />
    </svg>
  )
}

export default ChartQuadrantIcon
