import type { SVGProps } from 'react'

export interface RepeatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On repeat: the two arrows pull back, then chase each other one full lap clockwise round the track, each head steering
// through the corners behind its own line, and brake at home. The laps are __fx- copies of the lines.
const css = `
.la-repeat .la-repeat__fit, .la-repeat .la-repeat__turned { transform-box: view-box; transform-origin: 12px 12px; }
.la-repeat .la-repeat__turned { transform: rotate(180deg); }
.la-repeat .la-repeat__head-a { transform-box: view-box; transform-origin: 21px 6px; }
.la-repeat .la-repeat__head-b { transform-box: view-box; transform-origin: 3px 18px; }
.la-repeat .la-repeat__fx-run { opacity: 0; }
.la-repeat:hover .la-repeat__fit, .la-repeat.la-on .la-repeat__fit { animation: la-repeat-fit 1.2s both; }
.la-repeat:hover .la-repeat__line, .la-repeat.la-on .la-repeat__line { animation: la-repeat-pull 1.2s both; }
.la-repeat:hover .la-repeat__fx-run, .la-repeat.la-on .la-repeat__fx-run { animation: la-repeat-show 1.2s steps(1, end) both, la-repeat-run 1.2s linear both; }
.la-repeat:hover .la-repeat__head-a, .la-repeat.la-on .la-repeat__head-a { animation: la-repeat-chase-a 1.2s linear both; }
.la-repeat:hover .la-repeat__head-b, .la-repeat.la-on .la-repeat__head-b { animation: la-repeat-chase-b 1.2s linear both; }
@keyframes la-repeat-fit {
  0% { transform: none; stroke-width: 2; animation-timing-function: ease-in-out; }
  16%, 64% { transform: scale(0.8); stroke-width: 2.5; animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-repeat-pull {
  0% { opacity: 1; stroke-dasharray: 21.48px 200px; animation-timing-function: ease-in-out; }
  16% { opacity: 1; stroke-dasharray: 16.28px 200px; animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; stroke-dasharray: 21.48px 200px; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 1; stroke-dasharray: 21.48px 200px; }
}
@keyframes la-repeat-show {
  0% { opacity: 0; }
  16.1% { opacity: 1; }
  86.1%, 100% { opacity: 0; }
}
@keyframes la-repeat-run {
  0% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 0px; }
  2.7% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 0.28px; }
  5.3% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 1.16px; }
  8% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 2.5px; }
  10.7% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 3.84px; }
  13.3% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 4.72px; }
  16%, 20% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 5px; }
  22.2% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 4.89px; }
  24.4% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 4.53px; }
  26.6% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 3.9px; }
  28.8% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 2.94px; }
  31% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: 1.61px; }
  33.2% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -0.14px; }
  35.4% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -2.38px; }
  37.6% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -5.14px; }
  39.8% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -8.44px; }
  42% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -12.24px; }
  44.2% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -16.42px; }
  46.4% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -20.8px; }
  48.6% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -25.14px; }
  50.8% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -29.25px; }
  53% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -33.01px; }
  55.2% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -36.37px; }
  57.4% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -39.32px; }
  59.6% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -41.88px; }
  61.8% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -44.08px; }
  64% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -45.96px; }
  66.2% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -47.56px; }
  68.4% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -48.89px; }
  70.6% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -50.01px; }
  72.8% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -50.92px; }
  75% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -51.65px; }
  77.2% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -52.21px; }
  79.4% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -52.63px; }
  81.6% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -52.92px; }
  83.8% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -53.08px; }
  86%, 100% { stroke-dasharray: 21.283px 200px; stroke-dashoffset: -53.13px; }
}
@keyframes la-repeat-chase-a {
  0% { transform: translate(0px, 0px) rotate(0deg); }
  2.7% { transform: translate(-0.28px, 0px) rotate(0deg); }
  5.3% { transform: translate(-1.16px, 0px) rotate(0deg); }
  8% { transform: translate(-2.5px, 0px) rotate(0deg); }
  10.7% { transform: translate(-3.84px, 0px) rotate(0deg); }
  13.3% { transform: translate(-4.72px, 0px) rotate(0deg); }
  16%, 20% { transform: translate(-5px, 0px) rotate(0deg); }
  22.2% { transform: translate(-4.89px, 0px) rotate(0deg); }
  24.4% { transform: translate(-4.53px, 0px) rotate(0deg); }
  26.6% { transform: translate(-3.9px, 0px) rotate(0.01deg); }
  28.8% { transform: translate(-2.95px, 0.14px) rotate(1.6deg); }
  31% { transform: translate(-1.75px, 0.69px) rotate(8.1deg); }
  33.2% { transform: translate(-0.56px, 1.96px) rotate(24.51deg); }
  35.4% { transform: translate(0px, 4.09px) rotate(55.53deg); }
  37.6% { transform: translate(0px, 6.85px) rotate(83.46deg); }
  39.8% { transform: translate(-0.57px, 10.05px) rotate(96.6deg); }
  42% { transform: translate(-3.67px, 11.99px) rotate(139.52deg); }
  44.2% { transform: translate(-7.86px, 12px) rotate(178.14deg); }
  46.4% { transform: translate(-12.23px, 12px) rotate(180deg); }
  48.6% { transform: translate(-16.4px, 11.2px) rotate(189.38deg); }
  48.61% { transform: translate(-16.4px, 11.2px) rotate(-170.62deg); }
  50.8% { transform: translate(-18px, 7.6px) rotate(-120.28deg); }
  53% { transform: translate(-18px, 3.84px) rotate(-90.96deg); }
  55.2% { transform: translate(-16.55px, 0.91px) rotate(-72.31deg); }
  57.4% { transform: translate(-13.81px, 0px) rotate(-33.15deg); }
  59.6% { transform: translate(-11.25px, 0px) rotate(-7.21deg); }
  61.8% { transform: translate(-9.05px, 0px) rotate(0deg); }
  64% { transform: translate(-7.17px, 0px) rotate(0deg); }
  66.2% { transform: translate(-5.58px, 0px) rotate(0deg); }
  68.4% { transform: translate(-4.24px, 0px) rotate(0deg); }
  70.6% { transform: translate(-3.13px, 0px) rotate(0deg); }
  72.8% { transform: translate(-2.22px, 0px) rotate(0deg); }
  75% { transform: translate(-1.49px, 0px) rotate(0deg); }
  77.2% { transform: translate(-0.92px, 0px) rotate(0deg); }
  79.4% { transform: translate(-0.5px, 0px) rotate(0deg); }
  81.6% { transform: translate(-0.22px, 0px) rotate(0deg); }
  83.8% { transform: translate(-0.05px, 0px) rotate(0deg); }
  86%, 100% { transform: none; }
}
@keyframes la-repeat-chase-b {
  0% { transform: translate(0px, 0px) rotate(0deg); }
  2.7% { transform: translate(0.28px, 0px) rotate(0deg); }
  5.3% { transform: translate(1.16px, 0px) rotate(0deg); }
  8% { transform: translate(2.5px, 0px) rotate(0deg); }
  10.7% { transform: translate(3.84px, 0px) rotate(0deg); }
  13.3% { transform: translate(4.72px, 0px) rotate(0deg); }
  16%, 20% { transform: translate(5px, 0px) rotate(0deg); }
  22.2% { transform: translate(4.89px, 0px) rotate(0deg); }
  24.4% { transform: translate(4.53px, 0px) rotate(0deg); }
  26.6% { transform: translate(3.9px, 0px) rotate(0.01deg); }
  28.8% { transform: translate(2.95px, -0.14px) rotate(1.6deg); }
  31% { transform: translate(1.75px, -0.69px) rotate(8.1deg); }
  33.2% { transform: translate(0.56px, -1.96px) rotate(24.51deg); }
  35.4% { transform: translate(0px, -4.09px) rotate(55.53deg); }
  37.6% { transform: translate(0px, -6.85px) rotate(83.46deg); }
  39.8% { transform: translate(0.57px, -10.05px) rotate(96.6deg); }
  42% { transform: translate(3.67px, -11.99px) rotate(139.52deg); }
  44.2% { transform: translate(7.86px, -12px) rotate(178.14deg); }
  46.4% { transform: translate(12.23px, -12px) rotate(180deg); }
  48.6% { transform: translate(16.4px, -11.2px) rotate(189.38deg); }
  48.61% { transform: translate(16.4px, -11.2px) rotate(-170.62deg); }
  50.8% { transform: translate(18px, -7.6px) rotate(-120.28deg); }
  53% { transform: translate(18px, -3.84px) rotate(-90.96deg); }
  55.2% { transform: translate(16.55px, -0.91px) rotate(-72.31deg); }
  57.4% { transform: translate(13.81px, 0px) rotate(-33.15deg); }
  59.6% { transform: translate(11.25px, 0px) rotate(-7.21deg); }
  61.8% { transform: translate(9.05px, 0px) rotate(0deg); }
  64% { transform: translate(7.17px, 0px) rotate(0deg); }
  66.2% { transform: translate(5.58px, 0px) rotate(0deg); }
  68.4% { transform: translate(4.24px, 0px) rotate(0deg); }
  70.6% { transform: translate(3.13px, 0px) rotate(0deg); }
  72.8% { transform: translate(2.22px, 0px) rotate(0deg); }
  75% { transform: translate(1.49px, 0px) rotate(0deg); }
  77.2% { transform: translate(0.92px, 0px) rotate(0deg); }
  79.4% { transform: translate(0.5px, 0px) rotate(0deg); }
  81.6% { transform: translate(0.22px, 0px) rotate(0deg); }
  83.8% { transform: translate(0.05px, 0px) rotate(0deg); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-repeat .la-repeat__fit, .la-repeat .la-repeat__line, .la-repeat .la-repeat__fx-run, .la-repeat .la-repeat__head-a, .la-repeat .la-repeat__head-b { animation: none !important; } }
`

export function RepeatIcon({ size = 24, animate, className, ...props }: RepeatIconProps) {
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
      className={`la-repeat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-repeat__fit">
        <path className="la-repeat__line" d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path className="la-repeat__fx-run" d="M3 11v-1a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14" />
        <path className="la-repeat__head-a" d="m17 2 4 4-4 4" />
        <path className="la-repeat__line" d="M21 13v1a4 4 0 0 1-4 4H3" />
        <path className="la-repeat__fx-run la-repeat__turned" d="M3 11v-1a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14" />
        <path className="la-repeat__head-b" d="m7 22-4-4 4-4" />
      </g>
    </svg>
  )
}

export default RepeatIcon
