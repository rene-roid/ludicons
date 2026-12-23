import { type SVGProps } from 'react'

export interface PercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash winds back, then swings half a turn like a bat and knocks both zeros on round ahead of it: they fly on and slow down
// into each other's places.
const css = `
.la-percent__slash, .la-percent__zeros { transform-box: view-box; transform-origin: 12px 12px; }
.la-percent:hover .la-percent__slash, .la-percent.la-on .la-percent__slash { animation: la-percent-swing 1s linear both; }
.la-percent:hover .la-percent__zeros, .la-percent.la-on .la-percent__zeros { animation: la-percent-knock 1s linear both; }
@keyframes la-percent-swing {
  0% { transform: none; }
  2.5% { transform: rotate(-3.51deg); }
  5% { transform: rotate(-6.89deg); }
  7.5% { transform: rotate(-10deg); }
  10% { transform: rotate(-12.73deg); }
  12.5% { transform: rotate(-14.97deg); }
  15% { transform: rotate(-16.63deg); }
  17.5% { transform: rotate(-17.65deg); }
  20% { transform: rotate(-18deg); }
  22.5% { transform: rotate(-17.22deg); }
  25% { transform: rotate(-14.88deg); }
  27.5% { transform: rotate(-10.97deg); }
  30% { transform: rotate(-5.5deg); }
  32.5% { transform: rotate(1.53deg); }
  35% { transform: rotate(10.12deg); }
  37.5% { transform: rotate(20.28deg); }
  40% { transform: rotate(32deg); }
  42.5% { transform: rotate(45.28deg); }
  45% { transform: rotate(60.12deg); }
  47.5% { transform: rotate(76.53deg); }
  50% { transform: rotate(94.5deg); }
  52.5% { transform: rotate(113.94deg); }
  55% { transform: rotate(131.94deg); }
  57.5% { transform: rotate(147.09deg); }
  60% { transform: rotate(159.37deg); }
  62.5% { transform: rotate(168.8deg); }
  65% { transform: rotate(175.37deg); }
  67.5% { transform: rotate(179.09deg); }
  70%, 99.9% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-percent-knock {
  0% { transform: none; }
  2.5% { transform: rotate(0deg); }
  5% { transform: rotate(0deg); }
  7.5% { transform: rotate(0deg); }
  10% { transform: rotate(0deg); }
  12.5% { transform: rotate(0deg); }
  15% { transform: rotate(0deg); }
  17.5% { transform: rotate(0deg); }
  20% { transform: rotate(0deg); }
  22.5% { transform: rotate(0deg); }
  25% { transform: rotate(0deg); }
  27.5% { transform: rotate(0deg); }
  30% { transform: rotate(0deg); }
  32.5% { transform: rotate(0deg); }
  35% { transform: rotate(0deg); }
  37.5% { transform: rotate(0deg); }
  40% { transform: rotate(0deg); }
  42.5% { transform: rotate(0deg); }
  45% { transform: rotate(7.12deg); }
  47.5% { transform: rotate(23.53deg); }
  50% { transform: rotate(41.5deg); }
  52.5% { transform: rotate(60.96deg); }
  55% { transform: rotate(79.49deg); }
  57.5% { transform: rotate(96.04deg); }
  60% { transform: rotate(110.71deg); }
  62.5% { transform: rotate(123.6deg); }
  65% { transform: rotate(134.82deg); }
  67.5% { transform: rotate(144.48deg); }
  70% { transform: rotate(152.68deg); }
  72.5% { transform: rotate(159.54deg); }
  75% { transform: rotate(165.17deg); }
  77.5% { transform: rotate(169.68deg); }
  80% { transform: rotate(173.19deg); }
  82.5% { transform: rotate(175.81deg); }
  85% { transform: rotate(177.67deg); }
  87.5% { transform: rotate(178.88deg); }
  90% { transform: rotate(179.59deg); }
  92.5% { transform: rotate(179.91deg); }
  95%, 99.9% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-percent .la-percent__slash, .la-percent .la-percent__zeros { animation: none !important; } }
`

export function PercentIcon({ size = 24, animate, className, ...props }: PercentIconProps) {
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
      className={`la-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <line className="la-percent__slash" x1="19" x2="5" y1="5" y2="19" />
      <g className="la-percent__zeros">
        <circle cx="6.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </g>
    </svg>
  )
}

export default PercentIcon
