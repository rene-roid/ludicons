import { type SVGProps, useId } from 'react'

export interface FlagTriangleLeftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The perfect putt: the green spreads out around the pin, the ball comes rolling up slower and slower, stops on the
// lip of the hole, thinks about it, and drops in, and the pennant flaps for joy. Shared by the flags: the wind gets
// up and real waves run out along the cloth from the pole (a stand-in cut into strips that ride up and down, edge to
// edge; the pole stands still).
const css = `
.la-flag-triangle-left-playful { overflow: visible; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-ball { opacity: 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-far { opacity: 0; transform-box: view-box; transform-origin: 11px 22px; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-near { opacity: 0; transform-box: view-box; transform-origin: 21px 22px; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-1 { transform-box: view-box; transform-origin: 18px 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-2 { transform-box: view-box; transform-origin: 16.4px 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-3 { transform-box: view-box; transform-origin: 14.6px 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-4 { transform-box: view-box; transform-origin: 12.7px 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-5 { transform-box: view-box; transform-origin: 10.8px 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-6 { transform-box: view-box; transform-origin: 8.9px 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-7 { transform-box: view-box; transform-origin: 7px 0; }
.la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth { opacity: 0; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__cloth, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__cloth { animation: la-flag-triangle-left-playful-swap 1.35s steps(1, end) both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-ball, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-ball { animation: la-flag-triangle-left-playful-ball 1.35s both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-far, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-far { animation: la-flag-triangle-left-playful-grow 1.35s both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-near, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-near { animation: la-flag-triangle-left-playful-grow 1.35s both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth-1, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth-1 { animation: la-flag-triangle-left-playful-wave-1 1.35s linear both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth-2, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth-2 { animation: la-flag-triangle-left-playful-wave-2 1.35s linear both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth-3, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth-3 { animation: la-flag-triangle-left-playful-wave-3 1.35s linear both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth-4, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth-4 { animation: la-flag-triangle-left-playful-wave-4 1.35s linear both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth-5, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth-5 { animation: la-flag-triangle-left-playful-wave-5 1.35s linear both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth-6, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth-6 { animation: la-flag-triangle-left-playful-wave-6 1.35s linear both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth-7, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth-7 { animation: la-flag-triangle-left-playful-wave-7 1.35s linear both; }
.la-flag-triangle-left-playful:hover .la-flag-triangle-left-playful__fx-cloth, .la-flag-triangle-left-playful.la-on .la-flag-triangle-left-playful__fx-cloth { animation: la-flag-triangle-left-playful-show 1.35s steps(1, end) both; }
@keyframes la-flag-triangle-left-playful-swap {
  0% { opacity: 1; }
  1.48% { opacity: 0; }
  95.63% { opacity: 1; }
}
@keyframes la-flag-triangle-left-playful-ball {
  0% { opacity: 0; transform: translate(-20.7px, 0px); animation-timing-function: steps(1, end); }
  9.63% { opacity: 1; transform: translate(-18.7px, 0px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  41.48% { opacity: 1; transform: translate(-4.1px, 0px); animation-timing-function: linear; }
  51.85% { opacity: 1; transform: translate(-3.6px, 0px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  57.78% { opacity: 1; transform: translate(-1.3px, 1px); animation-timing-function: cubic-bezier(.3, .3, .9, .8); }
  63.7% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  63.78%, 100% { opacity: 0; transform: translate(0px, 7px); }
}
@keyframes la-flag-triangle-left-playful-grow {
  0% { opacity: 0; transform: scaleX(0); animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26%, 77.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  88.15% { opacity: 1; transform: scaleX(.2); animation-timing-function: steps(1, end); }
  88.22%, 100% { opacity: 0; transform: scaleX(0); }
}
@keyframes la-flag-triangle-left-playful-wave-1 {
  0%, 1.48% { transform: none; }
  5.56% { transform: skewY(0.2deg); }
  9.63% { transform: skewY(3deg); }
  13.7% { transform: skewY(3.6deg); }
  17.78% { transform: skewY(-1deg); }
  21.85% { transform: skewY(-5.1deg); }
  25.93% { transform: skewY(-4.2deg); }
  30% { transform: skewY(1deg); }
  34.07% { transform: skewY(5.1deg); }
  38.15% { transform: skewY(4.1deg); }
  42.22% { transform: skewY(-1deg); }
  46.3% { transform: skewY(-5.1deg); }
  50.37% { transform: skewY(-4.2deg); }
  54.44% { transform: skewY(1deg); }
  58.52% { transform: skewY(5.1deg); }
  62.59% { transform: skewY(4.2deg); }
  66.67% { transform: skewY(-1.6deg); }
  70.74% { transform: skewY(-7.4deg); }
  74.81% { transform: skewY(-5.4deg); }
  78.89% { transform: skewY(1.2deg); }
  82.96% { transform: skewY(3.7deg); }
  87.04% { transform: skewY(1.6deg); }
  91.11% { transform: skewY(-0.2deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-left-playful-wave-2 {
  0%, 1.48% { transform: none; }
  5.56% { transform: skewY(-1.5deg); }
  9.63% { transform: translateY(-0.08px) skewY(0.8deg); }
  13.7% { transform: translateY(-0.1px) skewY(8.8deg); }
  17.78% { transform: translateY(0.03px) skewY(7.9deg); }
  21.85% { transform: translateY(0.14px) skewY(-1.6deg); }
  25.93% { transform: translateY(0.12px) skewY(-9.5deg); }
  30% { transform: translateY(-0.03px) skewY(-8deg); }
  34.07% { transform: translateY(-0.14px) skewY(1.4deg); }
  38.15% { transform: translateY(-0.11px) skewY(9.4deg); }
  42.22% { transform: translateY(0.03px) skewY(7.9deg); }
  46.3% { transform: translateY(0.14px) skewY(-1.6deg); }
  50.37% { transform: translateY(0.12px) skewY(-9.5deg); }
  54.44% { transform: translateY(-0.03px) skewY(-8deg); }
  58.52% { transform: translateY(-0.14px) skewY(1.4deg); }
  62.59% { transform: translateY(-0.12px) skewY(9.8deg); }
  66.67% { transform: translateY(0.05px) skewY(11.5deg); }
  70.74% { transform: translateY(0.21px) skewY(-2.4deg); }
  74.81% { transform: translateY(0.15px) skewY(-13deg); }
  78.89% { transform: translateY(-0.03px) skewY(-9.1deg); }
  82.96% { transform: translateY(-0.1px) skewY(1.2deg); }
  87.04% { transform: translateY(-0.05px) skewY(3.9deg); }
  91.11% { transform: skewY(1.2deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-left-playful-wave-3 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.04px) skewY(-2.5deg); }
  9.63% { transform: translateY(-0.11px) skewY(-5.2deg); }
  13.7% { transform: translateY(-0.38px) skewY(5deg); }
  17.78% { transform: translateY(-0.22px) skewY(14.5deg); }
  21.85% { transform: translateY(0.19px) skewY(9.3deg); }
  25.93% { transform: translateY(0.42px) skewY(-5.2deg); }
  30% { transform: translateY(0.22px) skewY(-14.4deg); }
  34.07% { transform: translateY(-0.19px) skewY(-9.2deg); }
  38.15% { transform: translateY(-0.41px) skewY(5.4deg); }
  42.22% { transform: translateY(-0.22px) skewY(14.5deg); }
  46.3% { transform: translateY(0.19px) skewY(9.3deg); }
  50.37% { transform: translateY(0.42px) skewY(-5.2deg); }
  54.44% { transform: translateY(0.22px) skewY(-14.4deg); }
  58.52% { transform: translateY(-0.19px) skewY(-9.2deg); }
  62.59% { transform: translateY(-0.43px) skewY(5.7deg); }
  66.67% { transform: translateY(-0.32px) skewY(20.4deg); }
  70.74% { transform: translateY(0.28px) skewY(13.6deg); }
  74.81% { transform: translateY(0.57px) skewY(-7.1deg); }
  78.89% { transform: translateY(0.25px) skewY(-16.1deg); }
  82.96% { transform: translateY(-0.14px) skewY(-6.9deg); }
  87.04% { transform: translateY(-0.17px) skewY(2.4deg); }
  91.11% { transform: translateY(-0.03px) skewY(2.1deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-left-playful-wave-4 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.13px) skewY(-1.2deg); }
  9.63% { transform: translateY(0.07px) skewY(-12.2deg); }
  13.7% { transform: translateY(-0.55px) skewY(-14.5deg); }
  17.78% { transform: translateY(-0.71px) skewY(5.3deg); }
  21.85% { transform: translateY(-0.12px) skewY(20.3deg); }
  25.93% { transform: translateY(0.59px) skewY(15.7deg); }
  30% { transform: translateY(0.71px) skewY(-5.3deg); }
  34.07% { transform: translateY(0.12px) skewY(-20.5deg); }
  38.15% { transform: translateY(-0.59px) skewY(-15.7deg); }
  42.22% { transform: translateY(-0.71px) skewY(5.3deg); }
  46.3% { transform: translateY(-0.12px) skewY(20.3deg); }
  50.37% { transform: translateY(0.59px) skewY(15.7deg); }
  54.44% { transform: translateY(0.71px) skewY(-5.3deg); }
  58.52% { transform: translateY(0.12px) skewY(-20.5deg); }
  62.59% { transform: translateY(-0.62px) skewY(-16.4deg); }
  66.67% { transform: translateY(-1.03px) skewY(7.7deg); }
  70.74% { transform: translateY(-0.18px) skewY(28.4deg); }
  74.81% { transform: translateY(0.8px) skewY(20.8deg); }
  78.89% { transform: translateY(0.8px) skewY(-6deg); }
  82.96% { transform: translateY(0.09px) skewY(-15.8deg); }
  87.04% { transform: translateY(-0.25px) skewY(-6.8deg); }
  91.11% { transform: translateY(-0.1px) skewY(0.5deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-left-playful-wave-5 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.17px) skewY(2.5deg); }
  9.63% { transform: translateY(0.48px) skewY(-7.2deg); }
  13.7% { transform: translateY(-0.05px) skewY(-22deg); }
  17.78% { transform: translateY(-0.89px) skewY(-12.8deg); }
  21.85% { transform: translateY(-0.82px) skewY(12.1deg); }
  25.93% { transform: translateY(0.06px) skewY(23.8deg); }
  30% { transform: translateY(0.89px) skewY(12.7deg); }
  34.07% { transform: translateY(0.83px) skewY(-12.1deg); }
  38.15% { transform: translateY(-0.06px) skewY(-23.9deg); }
  42.22% { transform: translateY(-0.89px) skewY(-12.8deg); }
  46.3% { transform: translateY(-0.82px) skewY(12.1deg); }
  50.37% { transform: translateY(0.06px) skewY(23.8deg); }
  54.44% { transform: translateY(0.89px) skewY(12.7deg); }
  58.52% { transform: translateY(0.83px) skewY(-12.1deg); }
  62.59% { transform: translateY(-0.06px) skewY(-24.7deg); }
  66.67% { transform: translateY(-1.29px) skewY(-18deg); }
  70.74% { transform: translateY(-1.21px) skewY(17.5deg); }
  74.81% { transform: translateY(0.08px) skewY(30.9deg); }
  78.89% { transform: translateY(1px) skewY(14.3deg); }
  82.96% { transform: translateY(0.63px) skewY(-9.3deg); }
  87.04% { transform: translateY(-0.02px) skewY(-10.3deg); }
  91.11% { transform: translateY(-0.12px) skewY(-1.8deg); }
  95.19% { transform: skewY(0.1deg); }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-left-playful-wave-6 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(0.08px) skewY(5.7deg); }
  9.63% { transform: translateY(0.71px) skewY(9.1deg); }
  13.7% { transform: translateY(0.71px) skewY(-13deg); }
  17.78% { transform: translateY(-0.46px) skewY(-27.5deg); }
  21.85% { transform: translateY(-1.23px) skewY(-15.1deg); }
  25.93% { transform: translateY(-0.78px) skewY(14.2deg); }
  30% { transform: translateY(0.46px) skewY(27.8deg); }
  34.07% { transform: translateY(1.24px) skewY(15.4deg); }
  38.15% { transform: translateY(0.78px) skewY(-14deg); }
  42.22% { transform: translateY(-0.46px) skewY(-27.5deg); }
  46.3% { transform: translateY(-1.23px) skewY(-15.1deg); }
  50.37% { transform: translateY(-0.78px) skewY(14.2deg); }
  54.44% { transform: translateY(0.46px) skewY(27.8deg); }
  58.52% { transform: translateY(1.24px) skewY(15.4deg); }
  62.59% { transform: translateY(0.81px) skewY(-14.7deg); }
  66.67% { transform: translateY(-0.67px) skewY(-37.1deg); }
  70.74% { transform: translateY(-1.8px) skewY(-21.5deg); }
  74.81% { transform: translateY(-1.05px) skewY(18.8deg); }
  78.89% { transform: translateY(0.52px) skewY(30.7deg); }
  82.96% { transform: translateY(0.94px) skewY(11.7deg); }
  87.04% { transform: translateY(0.32px) skewY(-5.8deg); }
  91.11% { transform: translateY(-0.06px) skewY(-3.9deg); }
  95.19% { transform: none; }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-left-playful-wave-7 {
  0%, 1.48% { transform: none; }
  5.56% { transform: translateY(-0.1px) skewY(4.5deg); }
  9.63% { transform: translateY(0.41px) skewY(16.4deg); }
  13.7% { transform: translateY(1.15px) skewY(3.7deg); }
  17.78% { transform: translateY(0.53px) skewY(-24.1deg); }
  21.85% { transform: translateY(-0.72px) skewY(-27.3deg); }
  25.93% { transform: translateY(-1.26px) skewY(-4.2deg); }
  30% { transform: translateY(-0.54px) skewY(24deg); }
  34.07% { transform: translateY(0.71px) skewY(27.1deg); }
  38.15% { transform: translateY(1.26px) skewY(4.2deg); }
  42.22% { transform: translateY(0.53px) skewY(-24.1deg); }
  46.3% { transform: translateY(-0.72px) skewY(-27.3deg); }
  50.37% { transform: translateY(-1.26px) skewY(-4.2deg); }
  54.44% { transform: translateY(-0.54px) skewY(24deg); }
  58.52% { transform: translateY(0.71px) skewY(27.1deg); }
  62.59% { transform: translateY(1.31px) skewY(4.3deg); }
  66.67% { transform: translateY(0.77px) skewY(-32.8deg); }
  70.74% { transform: translateY(-1.05px) skewY(-37.1deg); }
  74.81% { transform: translateY(-1.7px) skewY(-5.5deg); }
  78.89% { transform: translateY(-0.61px) skewY(26.6deg); }
  82.96% { transform: translateY(0.54px) skewY(21.4deg); }
  87.04% { transform: translateY(0.52px) skewY(1.6deg); }
  91.11% { transform: translateY(0.07px) skewY(-3.4deg); }
  95.19% { transform: skewY(-0.1deg); }
  95.56%, 100% { transform: none; }
}
@keyframes la-flag-triangle-left-playful-show {
  0% { opacity: 0; }
  1.48% { opacity: 1; }
  95.63%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flag-triangle-left-playful .la-flag-triangle-left-playful__cloth, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-ball, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-far, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-near, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-1, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-2, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-3, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-4, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-5, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-6, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth-7, .la-flag-triangle-left-playful .la-flag-triangle-left-playful__fx-cloth { animation: none !important; } }
`

export function FlagTriangleLeftPlayfulIcon({ size = 24, animate, className, ...props }: FlagTriangleLeftPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const turfId = `la-flag-triangle-left-playful-turf-${uid}`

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
      className={`la-flag-triangle-left-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={turfId}>
          <rect x="-24" y="-24" width="72" height="47" />
        </clipPath>
      </defs>
      <path className="la-flag-triangle-left-playful__cloth" d="M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5" />
      <g className="la-flag-triangle-left-playful__fx-cloth">
        <path className="la-flag-triangle-left-playful__fx-cloth-pole" d="M18 22V2.8" />
        <g fill="currentColor" stroke="none">
          <path className="la-flag-triangle-left-playful__fx-cloth-1" d="M17 2.8L17.03 2.9L17.1 2.97L17.29 2.98L16.2 3.52L16.2 1.29L16.66 1.08L17.11 1L17.65 1.06L18.08 1.23L18.44 1.5L18.77 1.92L18.94 2.34L19 2.8ZM16.2 13.48L18.45 14.61L17.55 16.39L16.2 15.71Z" />
          <path className="la-flag-triangle-left-playful__fx-cloth-2" d="M16.4 3.42L14.4 4.42L14.4 2.19L16.4 1.19ZM14.4 12.58L16.4 13.58L16.4 15.82L14.4 14.82Z" />
          <path className="la-flag-triangle-left-playful__fx-cloth-3" d="M14.6 4.32L12.5 5.37L12.5 3.14L14.6 2.09ZM12.5 11.63L14.6 12.68L14.6 14.91L12.5 13.87Z" />
          <path className="la-flag-triangle-left-playful__fx-cloth-4" d="M12.7 5.28L10.6 6.32L10.6 4.09L12.7 3.04ZM10.6 10.68L12.7 11.73L12.7 13.97L10.6 12.91Z" />
          <path className="la-flag-triangle-left-playful__fx-cloth-5" d="M10.8 6.22L8.7 7.27L8.7 5.03L10.8 3.99ZM8.7 9.73L10.8 10.78L10.8 13.01L8.7 11.96Z" />
          <path className="la-flag-triangle-left-playful__fx-cloth-6" d="M8.9 7.17L6.8 8.22L6.8 5.99L8.9 4.93ZM6.8 8.78L8.9 9.83L8.9 12.06L6.8 11.02Z" />
          <path className="la-flag-triangle-left-playful__fx-cloth-7" d="M7 8.12L5.87 8.69L5.96 8.61L6 8.5L5.96 8.39L5.87 8.31L7 8.88L7 11.12L4.95 10.09L4.6 9.84L4.37 9.59L4.15 9.23L4.03 8.83L4 8.5L4.05 8.08L4.15 7.77L4.37 7.41L4.6 7.16L4.95 6.91L7 5.89Z" />
        </g>
      </g>
      <path className="la-flag-triangle-left-playful__fx-far" d="M10.4 22H1" />
      <path className="la-flag-triangle-left-playful__fx-near" d="M21.2 22H23" />
      <g clipPath={`url(#${turfId})`}>
        <circle className="la-flag-triangle-left-playful__fx-ball" fill="currentColor" stroke="none" cx="14.7" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default FlagTriangleLeftPlayfulIcon
