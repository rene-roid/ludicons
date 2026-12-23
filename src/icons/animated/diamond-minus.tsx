import type { SVGProps } from 'react'

export interface DiamondMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// knocked over: the minus draws back and jabs its end into the right corner, and the diamond topples over onto its flat side, a square for a beat with the minus still level, then is heaved on up onto its next point
const css = `
.la-diamond-minus__gem { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-minus:hover .la-diamond-minus__gem, .la-diamond-minus.la-on .la-diamond-minus__gem { animation: la-diamond-minus-topple 1s linear both; }
.la-diamond-minus:hover .la-diamond-minus__minus, .la-diamond-minus.la-on .la-diamond-minus__minus { animation: la-diamond-minus-jab 1s linear both; }
@keyframes la-diamond-minus-topple {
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
@keyframes la-diamond-minus-jab {
  0% { transform: none; }
  2.8% { transform: translate(-.24px, 0px); }
  5.6% { transform: translate(-.96px, .01px); }
  8.4% { transform: translate(-1.85px, .04px); }
  11.2% { transform: translate(-2.4px, .08px); }
  14% { transform: translate(-2.48px, .09px); }
  17.1% { transform: translate(-2.08px, .08px); }
  20.3% { transform: translate(-1.05px, .05px); }
  23.4% { transform: translate(1.17px, .01px); }
  24% { transform: translate(2.6px, .01px); }
  26.6% { transform: translate(1.74px, .01px); }
  29.7% { transform: translate(.89px, .1px); }
  32.9% { transform: translate(.26px, .46px); }
  36%, 54% { transform: translate(0px, 2.23px); }
  57% { transform: translate(0px, 2.15px); }
  60% { transform: translate(0px, 1.9px); }
  63% { transform: translate(0px, 1.5px); }
  66% { transform: translate(0px, 1.03px); }
  69% { transform: translate(0px, .59px); }
  72% { transform: translate(0px, .27px); }
  75% { transform: translate(0px, .09px); }
  78% { transform: translate(0px, .03px); }
  81%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-minus .la-diamond-minus__gem, .la-diamond-minus .la-diamond-minus__minus { animation: none !important; } }
`

export function DiamondMinusIcon({ size = 24, animate, className, ...props }: DiamondMinusIconProps) {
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
      className={`la-diamond-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-diamond-minus__gem" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      <path className="la-diamond-minus__minus" d="M8 12h8" />
    </svg>
  )
}

export default DiamondMinusIcon
