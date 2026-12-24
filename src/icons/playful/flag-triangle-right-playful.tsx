import { type SVGProps, useId } from 'react'

export interface FlagTriangleRightPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hole in one: the green spreads out around the pin, the ball drops out of the sky, bounces once and plops straight
// into the hole, and the pennant flaps for joy. Shared by the flags: the wind gets up and real waves run out along
// the cloth from the pole (a stand-in cut into strips that ride up and down, edge to edge; the pole stands still).
const css = `
.la-flag-triangle-right-playful { overflow: visible; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-ball { opacity: 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-far { opacity: 0; transform-box: view-box; transform-origin: 13px 22px; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-near { opacity: 0; transform-box: view-box; transform-origin: 3px 22px; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-1 { transform-box: view-box; transform-origin: 6px 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-2 { transform-box: view-box; transform-origin: 7.6px 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-3 { transform-box: view-box; transform-origin: 9.4px 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-4 { transform-box: view-box; transform-origin: 11.3px 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-5 { transform-box: view-box; transform-origin: 13.2px 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-6 { transform-box: view-box; transform-origin: 15.1px 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-7 { transform-box: view-box; transform-origin: 17px 0; }
.la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth { opacity: 0; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__cloth, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__cloth { animation: la-flag-triangle-right-playful-swap 1.35s steps(1, end) both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-ball, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-ball { animation: la-flag-triangle-right-playful-ball 1.35s both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-far, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-far { animation: la-flag-triangle-right-playful-grow 1.35s both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-near, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-near { animation: la-flag-triangle-right-playful-grow 1.35s both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth-1, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth-1 { animation: la-flag-triangle-right-playful-wave-1 1.35s linear both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth-2, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth-2 { animation: la-flag-triangle-right-playful-wave-2 1.35s linear both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth-3, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth-3 { animation: la-flag-triangle-right-playful-wave-3 1.35s linear both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth-4, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth-4 { animation: la-flag-triangle-right-playful-wave-4 1.35s linear both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth-5, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth-5 { animation: la-flag-triangle-right-playful-wave-5 1.35s linear both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth-6, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth-6 { animation: la-flag-triangle-right-playful-wave-6 1.35s linear both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth-7, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth-7 { animation: la-flag-triangle-right-playful-wave-7 1.35s linear both; }
.la-flag-triangle-right-playful:hover .la-flag-triangle-right-playful__fx-cloth, .la-flag-triangle-right-playful.la-on .la-flag-triangle-right-playful__fx-cloth { animation: la-flag-triangle-right-playful-show 1.35s steps(1, end) both; }
@keyframes la-flag-triangle-right-playful-swap {
  0% { opacity: 1; }
  1.48% { opacity: 0; }
  95.63% { opacity: 1; }
}
@keyframes la-flag-triangle-right-playful-ball {
  0% { opacity: 0; transform: translate(22.7px, -23px); animation-timing-function: steps(1, end); }
  11.11% { opacity: 1; transform: translate(22.7px, -23px); animation-timing-function: linear; }
  13.33% { opacity: 1; transform: translate(21.37px, -21.23px); animation-timing-function: linear; }
  15.56% { opacity: 1; transform: translate(20.03px, -19.27px); animation-timing-function: linear; }
  17.78% { opacity: 1; transform: translate(18.7px, -17.11px); animation-timing-function: linear; }
  20% { opacity: 1; transform: translate(17.37px, -14.75px); animation-timing-function: linear; }
  22.22% { opacity: 1; transform: translate(16.03px, -12.2px); animation-timing-function: linear; }
  24.44% { opacity: 1; transform: translate(14.7px, -9.44px); animation-timing-function: linear; }
  26.67% { opacity: 1; transform: translate(13.37px, -6.49px); animation-timing-function: linear; }
  28.89% { opacity: 1; transform: translate(12.03px, -3.35px); animation-timing-function: linear; }
  31.11% { opacity: 1; transform: translate(10.7px, 0px); animation-timing-function: linear; }
  33.33% { opacity: 1; transform: translate(9.24px, -1.22px); animation-timing-function: linear; }
  35.56% { opacity: 1; transform: translate(7.78px, -2.06px); animation-timing-function: linear; }
  37.78% { opacity: 1; transform: translate(6.32px, -2.51px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(4.86px, -2.58px); animation-timing-function: linear; }
  42.22% { opacity: 1; transform: translate(3.4px, -2.26px); animation-timing-function: linear; }
  44.44% { opacity: 1; transform: translate(1.95px, -1.55px); animation-timing-function: linear; }
  46.67% { opacity: 1; transform: translate(0.49px, -0.45px); animation-timing-function: linear; }
  47.41% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, .2, .9, .8); }
  54.07% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  54.15%, 100% { opacity: 0; transform: translate(0px, 7px); }
}
@keyframes la-flag-triangle-right-playful-grow {
  0% { opacity: 0; transform: scaleX(0); animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26%, 77.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  88.15% { opacity: 1; transform: scaleX(.2); animation-timing-function: steps(1, end); }
  88.22%, 100% { opacity: 0; transform: scaleX(0); }
}
@keyframes la-flag-triangle-right-playful-wave-1 {
  0%, 1.48% { transform: none; }
  5.56% { transform: skewY(-0.2deg); }
  9.63% { transform: skewY(-3deg); }
  13.7% { transform: skewY(-3.6deg); }
  17.78% { transform: skewY(1deg); }
  21.85% { transform: skewY(5.1deg); }
  25.93% { transform: skewY(4.2deg); }
  30% { transform: skewY(-1deg); }
  34.07% { transform: skewY(-5.1deg); }
  38.15% { transform: skewY(-4.1deg); }
  42.22% { transform: skewY(1deg); }
  46.3% { transform: skewY(5.1deg); }
  50.37% { transform: skewY(4.2deg); }
  54.44% { transform: skewY(-1.2deg); }
  58.52% { transform: skewY(-7.5deg); }
  62.59% { transform: skewY(-5.8deg); }
  66.67% { transform: skewY(1.4deg); }
  70.74% { transform: skewY(5.7deg); }
  74.81% { transform: skewY(4.2deg); }
  78.89% { transform: skewY(-0.9deg); }
  82.96% { transform: skewY(-3.6deg); }
  87.04% { transform: skewY(-1.6deg); }
  91.11% { transform: skewY(0.2deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-playful-wave-2 {
  0%, 1.48% { transform: none; }
  5.56% { transform: skewY(1.5deg); }
  9.63% { transform: translateY(-0.08px) skewY(-0.8deg); }
  13.7% { transform: translateY(-0.1px) skewY(-8.8deg); }
  17.78% { transform: translateY(0.03px) skewY(-7.9deg); }
  21.85% { transform: translateY(0.14px) skewY(1.6deg); }
  25.93% { transform: translateY(0.12px) skewY(9.5deg); }
  30% { transform: translateY(-0.03px) skewY(8deg); }
  34.07% { transform: translateY(-0.14px) skewY(-1.4deg); }
  38.15% { transform: translateY(-0.11px) skewY(-9.4deg); }
  42.22% { transform: translateY(0.03px) skewY(-7.9deg); }
  46.3% { transform: translateY(0.14px) skewY(1.6deg); }
  50.37% { transform: translateY(0.12px) skewY(9.5deg); }
  54.44% { transform: translateY(-0.03px) skewY(9.6deg); }
  58.52% { transform: translateY(-0.21px) skewY(-2.1deg); }
  62.59% { transform: translateY(-0.16px) skewY(-13.5deg); }
  66.67% { transform: translateY(0.04px) skewY(-10.3deg); }
  70.74% { transform: translateY(0.16px) skewY(1.8deg); }
  74.81% { transform: translateY(0.12px) skewY(9.6deg); }
  78.89% { transform: translateY(-0.03px) skewY(7.7deg); }
  82.96% { transform: translateY(-0.1px) skewY(-1.1deg); }
  87.04% { transform: translateY(-0.05px) skewY(-3.9deg); }
  91.11% { transform: skewY(-1.2deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-playful-wave-3 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.04px) skewY(2.5deg); }
  9.63% { transform: translateY(-0.11px) skewY(5.2deg); }
  13.7% { transform: translateY(-0.38px) skewY(-5deg); }
  17.78% { transform: translateY(-0.22px) skewY(-14.5deg); }
  21.85% { transform: translateY(0.19px) skewY(-9.3deg); }
  25.93% { transform: translateY(0.42px) skewY(5.2deg); }
  30% { transform: translateY(0.22px) skewY(14.4deg); }
  34.07% { transform: translateY(-0.19px) skewY(9.2deg); }
  38.15% { transform: translateY(-0.41px) skewY(-5.4deg); }
  42.22% { transform: translateY(-0.22px) skewY(-14.5deg); }
  46.3% { transform: translateY(0.19px) skewY(-9.3deg); }
  50.37% { transform: translateY(0.42px) skewY(5.2deg); }
  54.44% { transform: translateY(0.27px) skewY(16.9deg); }
  58.52% { transform: translateY(-0.28px) skewY(13.3deg); }
  62.59% { transform: translateY(-0.59px) skewY(-7.7deg); }
  66.67% { transform: translateY(-0.29px) skewY(-18.6deg); }
  70.74% { transform: translateY(0.21px) skewY(-10.4deg); }
  74.81% { transform: translateY(0.42px) skewY(5.1deg); }
  78.89% { transform: translateY(0.22px) skewY(13.6deg); }
  82.96% { transform: translateY(-0.13px) skewY(6.6deg); }
  87.04% { transform: translateY(-0.17px) skewY(-2.4deg); }
  91.11% { transform: translateY(-0.03px) skewY(-2.1deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-playful-wave-4 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.13px) skewY(1.2deg); }
  9.63% { transform: translateY(0.07px) skewY(12.2deg); }
  13.7% { transform: translateY(-0.55px) skewY(14.5deg); }
  17.78% { transform: translateY(-0.71px) skewY(-5.3deg); }
  21.85% { transform: translateY(-0.12px) skewY(-20.3deg); }
  25.93% { transform: translateY(0.59px) skewY(-15.7deg); }
  30% { transform: translateY(0.71px) skewY(5.3deg); }
  34.07% { transform: translateY(0.12px) skewY(20.5deg); }
  38.15% { transform: translateY(-0.59px) skewY(15.7deg); }
  42.22% { transform: translateY(-0.71px) skewY(-5.3deg); }
  46.3% { transform: translateY(-0.12px) skewY(-20.3deg); }
  50.37% { transform: translateY(0.59px) skewY(-15.7deg); }
  54.44% { transform: translateY(0.85px) skewY(6.3deg); }
  58.52% { transform: translateY(0.17px) skewY(28.8deg); }
  62.59% { transform: translateY(-0.85px) skewY(22deg); }
  66.67% { transform: translateY(-0.93px) skewY(-6.7deg); }
  70.74% { transform: translateY(-0.14px) skewY(-22.7deg); }
  74.81% { transform: translateY(0.59px) skewY(-15.7deg); }
  78.89% { transform: translateY(0.68px) skewY(5deg); }
  82.96% { transform: translateY(0.08px) skewY(15.2deg); }
  87.04% { transform: translateY(-0.25px) skewY(6.8deg); }
  91.11% { transform: translateY(-0.1px) skewY(-0.5deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-playful-wave-5 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.17px) skewY(-2.5deg); }
  9.63% { transform: translateY(0.48px) skewY(7.2deg); }
  13.7% { transform: translateY(-0.05px) skewY(22deg); }
  17.78% { transform: translateY(-0.89px) skewY(12.8deg); }
  21.85% { transform: translateY(-0.82px) skewY(-12.1deg); }
  25.93% { transform: translateY(0.06px) skewY(-23.8deg); }
  30% { transform: translateY(0.89px) skewY(-12.7deg); }
  34.07% { transform: translateY(0.83px) skewY(12.1deg); }
  38.15% { transform: translateY(-0.06px) skewY(23.9deg); }
  42.22% { transform: translateY(-0.89px) skewY(12.8deg); }
  46.3% { transform: translateY(-0.82px) skewY(-12.1deg); }
  50.37% { transform: translateY(0.06px) skewY(-23.8deg); }
  54.44% { transform: translateY(1.06px) skewY(-15deg); }
  58.52% { transform: translateY(1.21px) skewY(17.7deg); }
  62.59% { transform: translateY(-0.08px) skewY(32.2deg); }
  66.67% { transform: translateY(-1.15px) skewY(16.3deg); }
  70.74% { transform: translateY(-0.93px) skewY(-13.7deg); }
  74.81% { transform: translateY(0.06px) skewY(-24deg); }
  78.89% { transform: translateY(0.84px) skewY(-12deg); }
  82.96% { transform: translateY(0.6px) skewY(8.9deg); }
  87.04% { transform: translateY(-0.02px) skewY(10.3deg); }
  91.11% { transform: translateY(-0.12px) skewY(1.8deg); }
  95.19% { transform: skewY(-0.1deg); }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-playful-wave-6 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.08px) skewY(-5.7deg); }
  9.63% { transform: translateY(0.71px) skewY(-9.1deg); }
  13.7% { transform: translateY(0.71px) skewY(13deg); }
  17.78% { transform: translateY(-0.46px) skewY(27.5deg); }
  21.85% { transform: translateY(-1.23px) skewY(15.1deg); }
  25.93% { transform: translateY(-0.78px) skewY(-14.2deg); }
  30% { transform: translateY(0.46px) skewY(-27.8deg); }
  34.07% { transform: translateY(1.24px) skewY(-15.4deg); }
  38.15% { transform: translateY(0.78px) skewY(14deg); }
  42.22% { transform: translateY(-0.46px) skewY(27.5deg); }
  46.3% { transform: translateY(-1.23px) skewY(15.1deg); }
  50.37% { transform: translateY(-0.78px) skewY(-14.2deg); }
  54.44% { transform: translateY(0.55px) skewY(-32deg); }
  58.52% { transform: translateY(1.82px) skewY(-21.9deg); }
  62.59% { transform: translateY(1.11px) skewY(19.8deg); }
  66.67% { transform: translateY(-0.59px) skewY(34.2deg); }
  70.74% { transform: translateY(-1.4px) skewY(17deg); }
  74.81% { transform: translateY(-0.79px) skewY(-14.4deg); }
  78.89% { transform: translateY(0.44px) skewY(-26.6deg); }
  82.96% { transform: translateY(0.9px) skewY(-11.4deg); }
  87.04% { transform: translateY(0.32px) skewY(5.8deg); }
  91.11% { transform: translateY(-0.06px) skewY(3.9deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-playful-wave-7 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(-0.1px) skewY(-4.5deg); }
  9.63% { transform: translateY(0.41px) skewY(-16.4deg); }
  13.7% { transform: translateY(1.15px) skewY(-3.7deg); }
  17.78% { transform: translateY(0.53px) skewY(24.1deg); }
  21.85% { transform: translateY(-0.72px) skewY(27.3deg); }
  25.93% { transform: translateY(-1.26px) skewY(4.2deg); }
  30% { transform: translateY(-0.54px) skewY(-24deg); }
  34.07% { transform: translateY(0.71px) skewY(-27.1deg); }
  38.15% { transform: translateY(1.26px) skewY(-4.2deg); }
  42.22% { transform: translateY(0.53px) skewY(24.1deg); }
  46.3% { transform: translateY(-0.72px) skewY(27.3deg); }
  50.37% { transform: translateY(-1.26px) skewY(4.2deg); }
  54.44% { transform: translateY(-0.64px) skewY(-27.9deg); }
  58.52% { transform: translateY(1.06px) skewY(-37.2deg); }
  62.59% { transform: translateY(1.8px) skewY(-5.7deg); }
  66.67% { transform: translateY(0.7px) skewY(30deg); }
  70.74% { transform: translateY(-0.82px) skewY(30.2deg); }
  74.81% { transform: translateY(-1.27px) skewY(4.1deg); }
  78.89% { transform: translateY(-0.51px) skewY(-22.9deg); }
  82.96% { transform: translateY(0.52px) skewY(-20.4deg); }
  87.04% { transform: translateY(0.52px) skewY(-1.6deg); }
  91.11% { transform: translateY(0.07px) skewY(3.4deg); }
  95.19% { transform: skewY(0.1deg); }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-right-playful-show {
  0% { opacity: 0; }
  1.48% { opacity: 1; }
  95.63%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flag-triangle-right-playful .la-flag-triangle-right-playful__cloth, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-ball, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-far, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-near, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-1, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-2, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-3, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-4, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-5, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-6, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth-7, .la-flag-triangle-right-playful .la-flag-triangle-right-playful__fx-cloth { animation: none !important; } }
`

export function FlagTriangleRightPlayfulIcon({ size = 24, animate, className, ...props }: FlagTriangleRightPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const turfId = `la-flag-triangle-right-playful-turf-${uid}`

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
      className={`la-flag-triangle-right-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={turfId}>
          <rect x="-24" y="-24" width="72" height="47" />
        </clipPath>
      </defs>
      <path className="la-flag-triangle-right-playful__cloth" d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5" />
      <g className="la-flag-triangle-right-playful__fx-cloth">
        <path className="la-flag-triangle-right-playful__fx-cloth-pole" d="M6 22V2.8" />
        <g fill="currentColor" stroke="none">
          <path className="la-flag-triangle-right-playful__fx-cloth-1" d="M5 2.8L5.06 2.34L5.23 1.92L5.56 1.5L5.92 1.23L6.35 1.06L6.89 1L7.34 1.08L7.8 1.29L7.8 3.52L6.71 2.98L6.9 2.97L6.97 2.9L7 2.8ZM7.8 15.71L6.45 16.39L5.55 14.61L7.8 13.48Z" />
          <path className="la-flag-triangle-right-playful__fx-cloth-2" d="M7.6 1.19L9.6 2.19L9.6 4.42L7.6 3.42ZM9.6 14.82L7.6 15.82L7.6 13.58L9.6 12.58Z" />
          <path className="la-flag-triangle-right-playful__fx-cloth-3" d="M9.4 2.09L11.5 3.14L11.5 5.37L9.4 4.32ZM11.5 13.87L9.4 14.91L9.4 12.68L11.5 11.63Z" />
          <path className="la-flag-triangle-right-playful__fx-cloth-4" d="M11.3 3.04L13.4 4.09L13.4 6.32L11.3 5.28ZM13.4 12.91L11.3 13.97L11.3 11.73L13.4 10.68Z" />
          <path className="la-flag-triangle-right-playful__fx-cloth-5" d="M13.2 3.99L15.3 5.03L15.3 7.27L13.2 6.22ZM15.3 11.96L13.2 13.01L13.2 10.78L15.3 9.73Z" />
          <path className="la-flag-triangle-right-playful__fx-cloth-6" d="M15.1 4.93L17.2 5.99L17.2 8.22L15.1 7.17ZM17.2 11.02L15.1 12.06L15.1 9.83L17.2 8.78Z" />
          <path className="la-flag-triangle-right-playful__fx-cloth-7" d="M17 5.89L19.05 6.91L19.4 7.16L19.63 7.41L19.85 7.77L19.95 8.08L20 8.5L19.97 8.83L19.85 9.23L19.63 9.59L19.4 9.84L19.05 10.09L17 11.12L17 8.88L18.13 8.31L18.04 8.39L18 8.5L18.04 8.61L18.13 8.69L17 8.12Z" />
        </g>
      </g>
      <path className="la-flag-triangle-right-playful__fx-far" d="M13.6 22H23" />
      <path className="la-flag-triangle-right-playful__fx-near" d="M2.8 22H1" />
      <g clipPath={`url(#${turfId})`}>
        <circle className="la-flag-triangle-right-playful__fx-ball" fill="currentColor" stroke="none" cx="9.3" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default FlagTriangleRightPlayfulIcon
