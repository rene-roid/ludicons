import type { SVGProps } from 'react'

export interface DiamondPercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// percent means divide: the diamond topples over onto its flat side and the percent sign goes with it, a level division sign in a square for a beat, then as the diamond is heaved up onto its next point the sign swings on round, its two dots trading places
const css = `
.la-diamond-percent__gem { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-percent__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-percent:hover .la-diamond-percent__gem, .la-diamond-percent.la-on .la-diamond-percent__gem { animation: la-diamond-percent-topple 1s linear both; }
.la-diamond-percent:hover .la-diamond-percent__sign, .la-diamond-percent.la-on .la-diamond-percent__sign { animation: la-diamond-percent-divide 1s linear both; }
@keyframes la-diamond-percent-topple {
  0% { transform: none; }
  2.8% { transform: translate(0px, 0px) rotate(-.73deg); }
  5.6% { transform: translate(0px, .01px) rotate(-2.99deg); }
  8.4% { transform: translate(0px, .04px) rotate(-6.01deg); }
  11.2% { transform: translate(0px, .08px) rotate(-8.27deg); }
  14% { transform: translate(0px, .09px) rotate(-9deg); }
  17.1% { transform: translate(0px, .08px) rotate(-8.39deg); }
  20.3% { transform: translate(0px, .05px) rotate(-6.43deg); }
  23.4% { transform: translate(0px, .01px) rotate(-3.09deg); }
  26.6% { transform: translate(0px, .01px) rotate(2.08deg); }
  29.7% { transform: translate(0px, .1px) rotate(9.21deg); }
  32.9% { transform: translate(0px, .46px) rotate(19.97deg); }
  36%, 54% { transform: translate(0px, 2.23px) rotate(45deg); }
  57% { transform: translate(0px, 2.15px) rotate(45.89deg); }
  60% { transform: translate(0px, 1.9px) rotate(48.67deg); }
  63% { transform: translate(0px, 1.5px) rotate(53.43deg); }
  66% { transform: translate(0px, 1.03px) rotate(59.93deg); }
  69% { transform: translate(0px, .59px) rotate(67.5deg); }
  72% { transform: translate(0px, .27px) rotate(75.07deg); }
  75% { transform: translate(0px, .09px) rotate(81.57deg); }
  78% { transform: translate(0px, .03px) rotate(86.33deg); }
  81% { transform: translate(0px, .01px) rotate(89.11deg); }
  84%, 99% { transform: translate(0px, .01px) rotate(90deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@keyframes la-diamond-percent-divide {
  0% { transform: none; }
  2.8% { transform: translate(0px, 0px) rotate(-.73deg); }
  5.6% { transform: translate(0px, .01px) rotate(-2.99deg); }
  8.4% { transform: translate(0px, .04px) rotate(-6.01deg); }
  11.2% { transform: translate(0px, .08px) rotate(-8.27deg); }
  14% { transform: translate(0px, .09px) rotate(-9deg); }
  17.1% { transform: translate(0px, .08px) rotate(-8.39deg); }
  20.3% { transform: translate(0px, .05px) rotate(-6.43deg); }
  23.4% { transform: translate(0px, .01px) rotate(-3.09deg); }
  26.6% { transform: translate(0px, .01px) rotate(2.08deg); }
  29.7% { transform: translate(0px, .1px) rotate(9.21deg); }
  32.9% { transform: translate(0px, .46px) rotate(19.97deg); }
  36%, 54% { transform: translate(0px, 2.23px) rotate(45deg); }
  57% { transform: translate(0px, 2.15px) rotate(47.66deg); }
  60% { transform: translate(0px, 1.9px) rotate(56.02deg); }
  63% { transform: translate(0px, 1.5px) rotate(70.3deg); }
  66% { transform: translate(0px, 1.03px) rotate(89.8deg); }
  69% { transform: translate(0px, .59px) rotate(112.5deg); }
  72% { transform: translate(0px, .27px) rotate(135.2deg); }
  75% { transform: translate(0px, .09px) rotate(154.7deg); }
  78% { transform: translate(0px, .03px) rotate(168.98deg); }
  81% { transform: translate(0px, .01px) rotate(177.34deg); }
  84%, 99% { transform: translate(0px, .01px) rotate(180deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-percent .la-diamond-percent__gem, .la-diamond-percent .la-diamond-percent__sign { animation: none !important; } }
`

export function DiamondPercentIcon({ size = 24, animate, className, ...props }: DiamondPercentIconProps) {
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
      className={`la-diamond-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-diamond-percent__gem" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
      <g className="la-diamond-percent__sign">
        <path d="M9.2 9.2h.01" />
        <path d="m14.5 9.5-5 5" />
        <path d="M14.7 14.8h.01" />
      </g>
    </svg>
  )
}

export default DiamondPercentIcon
