import type { SVGProps } from 'react'

export interface Repeat2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reposted: the two arrows pull back down their sides, then chase each other one full lap clockwise round the square,
// each head steering through the corners behind its own line, and brake at home. The laps are __fx- copies of the lines.
const css = `
.la-repeat-2 .la-repeat-2__fit, .la-repeat-2 .la-repeat-2__turned { transform-box: view-box; transform-origin: 12px 12px; }
.la-repeat-2 .la-repeat-2__turned { transform: rotate(180deg); }
.la-repeat-2 .la-repeat-2__head-a { transform-box: view-box; transform-origin: 5px 6px; }
.la-repeat-2 .la-repeat-2__head-b { transform-box: view-box; transform-origin: 19px 18px; }
.la-repeat-2 .la-repeat-2__fx-run { opacity: 0; }
.la-repeat-2:hover .la-repeat-2__line, .la-repeat-2.la-on .la-repeat-2__line { animation: la-repeat-2-pull 1.2s both; }
.la-repeat-2:hover .la-repeat-2__fx-run, .la-repeat-2.la-on .la-repeat-2__fx-run { animation: la-repeat-2-show 1.2s steps(1, end) both, la-repeat-2-run 1.2s linear both; }
.la-repeat-2:hover .la-repeat-2__head-a, .la-repeat-2.la-on .la-repeat-2__head-a { animation: la-repeat-2-chase-a 1.2s linear both; }
.la-repeat-2:hover .la-repeat-2__head-b, .la-repeat-2.la-on .la-repeat-2__head-b { animation: la-repeat-2-chase-b 1.2s linear both; }
@keyframes la-repeat-2-pull {
  0% { opacity: 1; stroke-dasharray: 19.34px 200px; animation-timing-function: ease-in-out; }
  16% { opacity: 1; stroke-dasharray: 15.14px 200px; animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; stroke-dasharray: 19.34px 200px; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 1; stroke-dasharray: 19.34px 200px; }
}
@keyframes la-repeat-2-show {
  0% { opacity: 0; }
  16.1% { opacity: 1; }
  86.1%, 100% { opacity: 0; }
}
@keyframes la-repeat-2-run {
  0% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 0px; }
  2.7% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 0.22px; }
  5.3% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 0.93px; }
  8% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 2px; }
  10.7% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 3.07px; }
  13.3% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 3.78px; }
  16%, 20% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 4px; }
  22.2% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 3.9px; }
  24.4% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 3.58px; }
  26.6% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 3px; }
  28.8% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 2.14px; }
  31% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: 0.94px; }
  33.2% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -0.65px; }
  35.4% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -2.67px; }
  37.6% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -5.17px; }
  39.8% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -8.15px; }
  42% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -11.59px; }
  44.2% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -15.37px; }
  46.4% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -19.33px; }
  48.6% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -23.25px; }
  50.8% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -26.97px; }
  53% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -30.37px; }
  55.2% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -33.41px; }
  57.4% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -36.08px; }
  59.6% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -38.39px; }
  61.8% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -40.38px; }
  64% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -42.08px; }
  66.2% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -43.52px; }
  68.4% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -44.73px; }
  70.6% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -45.74px; }
  72.8% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -46.56px; }
  75% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -47.22px; }
  77.2% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -47.73px; }
  79.4% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.11px; }
  81.6% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.37px; }
  83.8% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.52px; }
  86%, 100% { stroke-dasharray: 19.142px 200px; stroke-dashoffset: -48.57px; }
}
@keyframes la-repeat-2-chase-a {
  0% { transform: translate(0px, 0px) rotate(0deg); }
  2.7% { transform: translate(0px, 0.22px) rotate(0deg); }
  5.3% { transform: translate(0px, 0.93px) rotate(0deg); }
  8% { transform: translate(0px, 2px) rotate(0deg); }
  10.7% { transform: translate(0px, 3.07px) rotate(0deg); }
  13.3% { transform: translate(0px, 3.78px) rotate(0deg); }
  16%, 20% { transform: translate(0px, 4px) rotate(0deg); }
  22.2% { transform: translate(0px, 3.9px) rotate(0deg); }
  24.4% { transform: translate(0px, 3.58px) rotate(0deg); }
  26.6% { transform: translate(0px, 3px) rotate(0deg); }
  28.8% { transform: translate(0px, 2.14px) rotate(0deg); }
  31% { transform: translate(0.28px, 0.99px) rotate(4deg); }
  33.2% { transform: translate(1.51px, 0.06px) rotate(24.7deg); }
  35.4% { transform: translate(3.53px, 0px) rotate(68.57deg); }
  37.6% { transform: translate(6.03px, 0px) rotate(90deg); }
  39.8% { transform: translate(9.01px, 0px) rotate(90deg); }
  42% { transform: translate(12.44px, 0.05px) rotate(90.72deg); }
  44.2% { transform: translate(14px, 3.09px) rotate(150.09deg); }
  46.4% { transform: translate(14px, 7.04px) rotate(180deg); }
  48.6% { transform: translate(13.77px, 10.93px) rotate(183.32deg); }
  48.61% { transform: translate(13.77px, 10.93px) rotate(-176.68deg); }
  50.8% { transform: translate(10.45px, 12px) rotate(-111.14deg); }
  53% { transform: translate(7.05px, 12px) rotate(-90deg); }
  55.2% { transform: translate(4.01px, 12px) rotate(-90deg); }
  57.4% { transform: translate(1.36px, 11.89px) rotate(-88.48deg); }
  59.6% { transform: translate(0.01px, 10.17px) rotate(-58.9deg); }
  61.8% { transform: translate(0px, 8.18px) rotate(-16.73deg); }
  64% { transform: translate(0px, 6.48px) rotate(-0.84deg); }
  66.2% { transform: translate(0px, 5.04px) rotate(0deg); }
  68.4% { transform: translate(0px, 3.83px) rotate(0deg); }
  70.6% { transform: translate(0px, 2.83px) rotate(0deg); }
  72.8% { transform: translate(0px, 2px) rotate(0deg); }
  75% { transform: translate(0px, 1.34px) rotate(0deg); }
  77.2% { transform: translate(0px, 0.83px) rotate(0deg); }
  79.4% { transform: translate(0px, 0.45px) rotate(0deg); }
  81.6% { transform: translate(0px, 0.2px) rotate(0deg); }
  83.8% { transform: translate(0px, 0.05px) rotate(0deg); }
  86%, 100% { transform: none; }
}
@keyframes la-repeat-2-chase-b {
  0% { transform: translate(0px, 0px) rotate(0deg); }
  2.7% { transform: translate(0px, -0.22px) rotate(0deg); }
  5.3% { transform: translate(0px, -0.93px) rotate(0deg); }
  8% { transform: translate(0px, -2px) rotate(0deg); }
  10.7% { transform: translate(0px, -3.07px) rotate(0deg); }
  13.3% { transform: translate(0px, -3.78px) rotate(0deg); }
  16%, 20% { transform: translate(0px, -4px) rotate(0deg); }
  22.2% { transform: translate(0px, -3.9px) rotate(0deg); }
  24.4% { transform: translate(0px, -3.58px) rotate(0deg); }
  26.6% { transform: translate(0px, -3px) rotate(0deg); }
  28.8% { transform: translate(0px, -2.14px) rotate(0deg); }
  31% { transform: translate(-0.28px, -0.99px) rotate(4deg); }
  33.2% { transform: translate(-1.51px, -0.06px) rotate(24.7deg); }
  35.4% { transform: translate(-3.53px, 0px) rotate(68.57deg); }
  37.6% { transform: translate(-6.03px, 0px) rotate(90deg); }
  39.8% { transform: translate(-9.01px, 0px) rotate(90deg); }
  42% { transform: translate(-12.44px, -0.05px) rotate(90.72deg); }
  44.2% { transform: translate(-14px, -3.09px) rotate(150.09deg); }
  46.4% { transform: translate(-14px, -7.04px) rotate(180deg); }
  48.6% { transform: translate(-13.77px, -10.93px) rotate(183.32deg); }
  48.61% { transform: translate(-13.77px, -10.93px) rotate(-176.68deg); }
  50.8% { transform: translate(-10.45px, -12px) rotate(-111.14deg); }
  53% { transform: translate(-7.05px, -12px) rotate(-90deg); }
  55.2% { transform: translate(-4.01px, -12px) rotate(-90deg); }
  57.4% { transform: translate(-1.36px, -11.89px) rotate(-88.48deg); }
  59.6% { transform: translate(-0.01px, -10.17px) rotate(-58.9deg); }
  61.8% { transform: translate(0px, -8.18px) rotate(-16.73deg); }
  64% { transform: translate(0px, -6.48px) rotate(-0.84deg); }
  66.2% { transform: translate(0px, -5.04px) rotate(0deg); }
  68.4% { transform: translate(0px, -3.83px) rotate(0deg); }
  70.6% { transform: translate(0px, -2.83px) rotate(0deg); }
  72.8% { transform: translate(0px, -2px) rotate(0deg); }
  75% { transform: translate(0px, -1.34px) rotate(0deg); }
  77.2% { transform: translate(0px, -0.83px) rotate(0deg); }
  79.4% { transform: translate(0px, -0.45px) rotate(0deg); }
  81.6% { transform: translate(0px, -0.2px) rotate(0deg); }
  83.8% { transform: translate(0px, -0.05px) rotate(0deg); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-repeat-2 .la-repeat-2__line, .la-repeat-2 .la-repeat-2__fx-run, .la-repeat-2 .la-repeat-2__head-a, .la-repeat-2 .la-repeat-2__head-b { animation: none !important; } }
`

export function Repeat2Icon({ size = 24, animate, className, ...props }: Repeat2IconProps) {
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
      className={`la-repeat-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-repeat-2__fit">
        <path className="la-repeat-2__line" d="M13 18H7a2 2 0 0 1-2-2V6" />
        <path className="la-repeat-2__fx-run" d="M13 18H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        <path className="la-repeat-2__head-a" d="m2 9 3-3 3 3" />
        <path className="la-repeat-2__line" d="M11 6h6a2 2 0 0 1 2 2v10" />
        <path className="la-repeat-2__fx-run la-repeat-2__turned" d="M13 18H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        <path className="la-repeat-2__head-b" d="m22 15-3 3-3-3" />
      </g>
    </svg>
  )
}

export default Repeat2Icon
