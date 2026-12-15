import { type SVGProps, useId } from 'react'

export interface CircleBounceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bounce again: the ball hangs at the top of its flight, then falls back down its own trail, faster and faster,
// the trail shrinking back into it as it goes, until it sits in the bottom of the bounce and squashes on the floor; it
// stretches as it leaves and flies back up the trail to where it was, slowing like a thrown ball, the trail drawn out of
// it again.
// The ball's centre rides the trail's last leg (stopping where its bottom meets the frame's floor) and then the leg's
// continuation to its rest place; the trail's end is kept at the ball's centre and a hole in the trail's mask, moving and squashing
// with the ball, hides the trail inside the ball, so the trail always runs into the ball's edge. Falling back down and flying
// back up are the same flight run each way (a fall that speeds up, a rise that slows), so gravity reads both times. The
// keyframes are sampled every 1% (linear between them) from that flight.
const css = `
.la-circle-bounce .la-circle-bounce__squash, .la-circle-bounce .la-circle-bounce__hole-squash { transform-box: view-box; transform-origin: 19px 9px; }
.la-circle-bounce:hover .la-circle-bounce__ball, .la-circle-bounce.la-on .la-circle-bounce__ball, .la-circle-bounce:hover .la-circle-bounce__hole, .la-circle-bounce.la-on .la-circle-bounce__hole { animation: la-circle-bounce-fly 1s linear both; }
.la-circle-bounce:hover .la-circle-bounce__squash, .la-circle-bounce.la-on .la-circle-bounce__squash, .la-circle-bounce:hover .la-circle-bounce__hole-squash, .la-circle-bounce.la-on .la-circle-bounce__hole-squash { animation: la-circle-bounce-squash 1s both; }
.la-circle-bounce:hover .la-circle-bounce__trail, .la-circle-bounce.la-on .la-circle-bounce__trail { animation: la-circle-bounce-trail 1s linear both; }
@keyframes la-circle-bounce-fly {
  0%, 2% { transform: none; }
  3% { transform: translate(-0.01px, 0px); }
  4% { transform: translate(-0.05px, 0.01px); }
  5% { transform: translate(-0.11px, 0.01px); }
  6% { transform: translate(-0.2px, 0.03px); }
  7% { transform: translate(-0.31px, 0.05px); }
  8% { transform: translate(-0.45px, 0.08px); }
  9% { transform: translate(-0.6px, 0.12px); }
  10% { transform: translate(-0.79px, 0.17px); }
  11% { transform: translate(-0.99px, 0.24px); }
  12% { transform: translate(-1.22px, 0.32px); }
  13% { transform: translate(-1.45px, 0.42px); }
  14% { transform: translate(-1.72px, 0.54px); }
  15% { transform: translate(-2px, 0.69px); }
  16% { transform: translate(-2.3px, 0.85px); }
  17% { transform: translate(-2.61px, 1.04px); }
  18% { transform: translate(-2.94px, 1.25px); }
  19% { transform: translate(-3.28px, 1.48px); }
  20% { transform: translate(-3.64px, 1.75px); }
  21% { transform: translate(-4.01px, 2.03px); }
  22% { transform: translate(-4.4px, 2.33px); }
  23% { transform: translate(-4.8px, 2.66px); }
  24% { transform: translate(-5.2px, 3.01px); }
  25% { transform: translate(-5.63px, 3.38px); }
  26% { transform: translate(-6.08px, 3.78px); }
  27% { transform: translate(-6.53px, 4.2px); }
  28% { transform: translate(-6.98px, 4.66px); }
  29% { transform: translate(-7.42px, 5.14px); }
  30% { transform: translate(-7.88px, 5.68px); }
  31% { transform: translate(-8.33px, 6.24px); }
  32% { transform: translate(-8.76px, 6.84px); }
  33% { transform: translate(-9.2px, 7.48px); }
  34% { transform: translate(-9.61px, 8.15px); }
  35% { transform: translate(-10.01px, 8.85px); }
  36% { transform: translate(-10.4px, 9.6px); }
  37% { transform: translate(-10.77px, 10.39px); }
  38% { transform: translate(-11.11px, 11.21px); }
  39% { transform: translate(-11.42px, 12.08px); }
  40%, 47% { transform: translate(-11.69px, 12.99px); }
  48% { transform: translate(-11.45px, 12.19px); }
  49% { transform: translate(-11.18px, 11.41px); }
  50% { transform: translate(-10.89px, 10.67px); }
  51% { transform: translate(-10.58px, 9.97px); }
  52% { transform: translate(-10.24px, 9.28px); }
  53% { transform: translate(-9.9px, 8.64px); }
  54% { transform: translate(-9.53px, 8.02px); }
  55% { transform: translate(-9.16px, 7.42px); }
  56% { transform: translate(-8.78px, 6.86px); }
  57% { transform: translate(-8.39px, 6.33px); }
  58% { transform: translate(-8px, 5.82px); }
  59% { transform: translate(-7.6px, 5.35px); }
  60% { transform: translate(-7.2px, 4.9px); }
  61% { transform: translate(-6.81px, 4.48px); }
  62% { transform: translate(-6.41px, 4.09px); }
  63% { transform: translate(-6.02px, 3.73px); }
  64% { transform: translate(-5.62px, 3.37px); }
  65% { transform: translate(-5.25px, 3.04px); }
  66% { transform: translate(-4.87px, 2.73px); }
  67% { transform: translate(-4.52px, 2.43px); }
  68% { transform: translate(-4.18px, 2.16px); }
  69% { transform: translate(-3.84px, 1.9px); }
  70% { transform: translate(-3.53px, 1.66px); }
  71% { transform: translate(-3.21px, 1.43px); }
  72% { transform: translate(-2.91px, 1.23px); }
  73% { transform: translate(-2.62px, 1.04px); }
  74% { transform: translate(-2.34px, 0.87px); }
  75% { transform: translate(-2.08px, 0.73px); }
  76% { transform: translate(-1.82px, 0.59px); }
  77% { transform: translate(-1.58px, 0.48px); }
  78% { transform: translate(-1.36px, 0.38px); }
  79% { transform: translate(-1.15px, 0.3px); }
  80% { transform: translate(-0.96px, 0.22px); }
  81% { transform: translate(-0.78px, 0.17px); }
  82% { transform: translate(-0.62px, 0.12px); }
  83% { transform: translate(-0.47px, 0.08px); }
  84% { transform: translate(-0.35px, 0.06px); }
  85% { transform: translate(-0.24px, 0.04px); }
  86% { transform: translate(-0.15px, 0.02px); }
  87% { transform: translate(-0.09px, 0.01px); }
  88% { transform: translate(-0.04px, 0.01px); }
  89% { transform: translate(-0.01px, 0px); }
  90%, 100% { transform: none; }
}
@keyframes la-circle-bounce-squash {
  0%, 37% { transform: none; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  40%, 43% { transform: scale(1.16, .82); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  48% { transform: scale(.93, 1.08); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@keyframes la-circle-bounce-trail {
  0%, 25% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.05; }
  27% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.08; }
  28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.11; }
  29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.14; }
  30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.17; }
  31% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.2; }
  32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.23; }
  33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.26; }
  34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.3; }
  35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.33; }
  36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.37; }
  37% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.41; }
  38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; }
  39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.49; }
  40%, 47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.53; }
  48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.49; }
  49% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; }
  50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.42; }
  51% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.39; }
  52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.35; }
  53% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.32; }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.29; }
  55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.26; }
  56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.23; }
  57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.2; }
  58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.18; }
  59% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.15; }
  60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.12; }
  61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.1; }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.07; }
  63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.05; }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-bounce .la-circle-bounce__ball, .la-circle-bounce .la-circle-bounce__hole, .la-circle-bounce .la-circle-bounce__hole-squash, .la-circle-bounce .la-circle-bounce__squash, .la-circle-bounce .la-circle-bounce__trail { animation: none !important; } }
`

export function CircleBounceIcon({ size = 24, animate, className, ...props }: CircleBounceIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const trailId = `la-circle-bounce-trail-${uid}`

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
      <defs>
        <mask id={trailId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <g className="la-circle-bounce__hole">
            <circle className="la-circle-bounce__hole-squash" cx="19" cy="6" r="3" fill="black" stroke="none" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${trailId})`}>
        <path className="la-circle-bounce__trail" pathLength={1} d="M2 13c2.5.5 5 4 5 8 0-2.16 1.813-7.536 6-11.293" />
      </g>
      <g className="la-circle-bounce__ball">
        <g className="la-circle-bounce__squash">
          <circle cx="19" cy="6" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default CircleBounceIcon
