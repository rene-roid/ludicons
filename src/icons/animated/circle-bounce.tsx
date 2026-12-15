import type { SVGProps } from 'react'

export interface CircleBounceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bounce again: the ball hangs at the top of its flight, then falls back down beside its trail, faster and faster,
// eating the trail up as it goes; it hits the floor and squashes, stretches as it leaves, and flies back up to where it
// was, slowing like a thrown ball, with the trail drawn out again behind it.
// Falling back down and flying back up are the same flight run each way (a fall that speeds up, a rise that slows), so
// gravity reads both times. The ball rides a copy of the trail's last leg moved up and to the right, so it sits on the
// floor at the bounce without leaving the frame, and the trail only shows where the ball is at least 5.3u away, so the two
// never touch. The keyframes are sampled every 1% (linear between them) from that flight.
const css = `
.la-circle-bounce .la-circle-bounce__squash { transform-box: view-box; transform-origin: 19px 9px; }
.la-circle-bounce:hover .la-circle-bounce__ball, .la-circle-bounce.la-on .la-circle-bounce__ball { animation: la-circle-bounce-fly 1.1s linear both; }
.la-circle-bounce:hover .la-circle-bounce__squash, .la-circle-bounce.la-on .la-circle-bounce__squash { animation: la-circle-bounce-squash 1.1s both; }
.la-circle-bounce:hover .la-circle-bounce__trail, .la-circle-bounce.la-on .la-circle-bounce__trail { animation: la-circle-bounce-trail 1.1s linear both; }
@keyframes la-circle-bounce-fly {
  0%, 4% { transform: none; }
  5% { transform: translate(-0.01px, 0px); }
  6% { transform: translate(-0.05px, 0.01px); }
  7% { transform: translate(-0.12px, 0.01px); }
  8% { transform: translate(-0.21px, 0.02px); }
  9% { transform: translate(-0.32px, 0.04px); }
  10% { transform: translate(-0.47px, 0.05px); }
  11% { transform: translate(-0.64px, 0.06px); }
  12% { transform: translate(-0.83px, 0.07px); }
  13% { transform: translate(-1.06px, 0.09px); }
  14% { transform: translate(-1.3px, 0.1px); }
  15% { transform: translate(-1.58px, 0.13px); }
  16% { transform: translate(-1.87px, 0.17px); }
  17% { transform: translate(-2.19px, 0.25px); }
  18% { transform: translate(-2.52px, 0.37px); }
  19% { transform: translate(-2.86px, 0.54px); }
  20% { transform: translate(-3.19px, 0.77px); }
  21% { transform: translate(-3.53px, 1.04px); }
  22% { transform: translate(-3.87px, 1.35px); }
  23% { transform: translate(-4.22px, 1.69px); }
  24% { transform: translate(-4.57px, 2.05px); }
  25% { transform: translate(-4.94px, 2.44px); }
  26% { transform: translate(-5.31px, 2.87px); }
  27% { transform: translate(-5.68px, 3.32px); }
  28% { transform: translate(-6.05px, 3.81px); }
  29% { transform: translate(-6.43px, 4.33px); }
  30% { transform: translate(-6.8px, 4.88px); }
  31% { transform: translate(-7.17px, 5.47px); }
  32% { transform: translate(-7.53px, 6.09px); }
  33% { transform: translate(-7.88px, 6.75px); }
  34% { transform: translate(-8.21px, 7.45px); }
  35% { transform: translate(-8.53px, 8.18px); }
  36% { transform: translate(-8.83px, 8.94px); }
  37% { transform: translate(-9.1px, 9.75px); }
  38% { transform: translate(-9.34px, 10.59px); }
  39% { transform: translate(-9.52px, 11.48px); }
  40%, 47% { transform: translate(-9.6px, 12.4px); }
  48% { transform: translate(-9.53px, 11.55px); }
  49% { transform: translate(-9.37px, 10.73px); }
  50% { transform: translate(-9.16px, 9.94px); }
  51% { transform: translate(-8.92px, 9.19px); }
  52% { transform: translate(-8.65px, 8.47px); }
  53% { transform: translate(-8.36px, 7.78px); }
  54% { transform: translate(-8.06px, 7.12px); }
  55% { transform: translate(-7.74px, 6.49px); }
  56% { transform: translate(-7.42px, 5.9px); }
  57% { transform: translate(-7.08px, 5.33px); }
  58% { transform: translate(-6.74px, 4.8px); }
  59% { transform: translate(-6.4px, 4.29px); }
  60% { transform: translate(-6.05px, 3.81px); }
  61% { transform: translate(-5.71px, 3.36px); }
  62% { transform: translate(-5.36px, 2.94px); }
  63% { transform: translate(-5.02px, 2.54px); }
  64% { transform: translate(-4.68px, 2.17px); }
  65% { transform: translate(-4.35px, 1.82px); }
  66% { transform: translate(-4.03px, 1.5px); }
  67% { transform: translate(-3.71px, 1.21px); }
  68% { transform: translate(-3.4px, 0.93px); }
  69% { transform: translate(-3.09px, 0.7px); }
  70% { transform: translate(-2.78px, 0.5px); }
  71% { transform: translate(-2.47px, 0.35px); }
  72% { transform: translate(-2.17px, 0.24px); }
  73% { transform: translate(-1.87px, 0.17px); }
  74% { transform: translate(-1.6px, 0.13px); }
  75% { transform: translate(-1.34px, 0.11px); }
  76% { transform: translate(-1.11px, 0.09px); }
  77% { transform: translate(-0.9px, 0.08px); }
  78% { transform: translate(-0.71px, 0.07px); }
  79% { transform: translate(-0.54px, 0.05px); }
  80% { transform: translate(-0.4px, 0.04px); }
  81% { transform: translate(-0.28px, 0.03px); }
  82% { transform: translate(-0.18px, 0.02px); }
  83% { transform: translate(-0.1px, 0.01px); }
  84% { transform: translate(-0.04px, 0.01px); }
  85% { transform: translate(-0.01px, 0px); }
  86%, 100% { transform: none; }
}
@keyframes la-circle-bounce-squash {
  0%, 37% { transform: none; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  40%, 43% { transform: scale(1.16, .82); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  48% { transform: scale(.93, 1.08); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@keyframes la-circle-bounce-trail {
  0%, 16% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.06; }
  18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.07; }
  19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.09; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.1; }
  21% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.12; }
  22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.14; }
  23% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.16; }
  24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.18; }
  25% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.21; }
  26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.23; }
  27% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.26; }
  28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.28; }
  29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.31; }
  30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.34; }
  31% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.37; }
  32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.4; }
  33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.44; }
  34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.47; }
  35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; }
  36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; }
  37%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.91; }
  51% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; }
  52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; }
  53% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.49; }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; }
  55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.42; }
  56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.39; }
  57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.36; }
  58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.34; }
  59% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.31; }
  60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.28; }
  61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.26; }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.23; }
  63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.21; }
  64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.19; }
  65% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.17; }
  66% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.15; }
  67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.13; }
  68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.11; }
  69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.1; }
  70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.08; }
  71% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.07; }
  72% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.06; }
  73%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-bounce .la-circle-bounce__ball, .la-circle-bounce .la-circle-bounce__squash, .la-circle-bounce .la-circle-bounce__trail { animation: none !important; } }
`

export function CircleBounceIcon({ size = 24, animate, className, ...props }: CircleBounceIconProps) {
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
      className={`la-circle-bounce${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-bounce__trail" pathLength={1} d="M2 13c2.5.5 5 4 5 8 0-2.16 1.813-7.536 6-11.293" />
      <g className="la-circle-bounce__ball">
        <g className="la-circle-bounce__squash">
          <circle cx="19" cy="6" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default CircleBounceIcon
