import { type SVGProps } from 'react'

export interface NumbersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counted round: 1, 2 and 3 pull back a little, then run one full lap round their triangle, each passing through the other two
// places, and slow down into their own spots in order again.
const css = `
.la-numbers:hover .la-numbers__one, .la-numbers.la-on .la-numbers__one { animation: la-numbers-one 1.2s linear both; }
.la-numbers:hover .la-numbers__two, .la-numbers.la-on .la-numbers__two { animation: la-numbers-two 1.2s linear both; }
.la-numbers:hover .la-numbers__three, .la-numbers.la-on .la-numbers__three { animation: la-numbers-three 1.2s linear both; }
@keyframes la-numbers-one {
  0% { transform: none; }
  3.12% { transform: translate(-1.28px, -0.17px); }
  6.25% { transform: translate(-2.27px, -0.24px); }
  9.38% { transform: translate(-2.85px, -0.25px); }
  12.5% { transform: translate(-3.01px, -0.25px); }
  15.62% { transform: translate(-2.83px, -0.25px); }
  18.75% { transform: translate(-2.4px, -0.25px); }
  21.88% { transform: translate(-1.66px, -0.21px); }
  25% { transform: translate(-0.52px, -0.08px); }
  28.12% { transform: translate(1.2px, -0.15px); }
  31.25% { transform: translate(3.22px, -0.25px); }
  34.38% { transform: translate(5.27px, -0.05px); }
  37.5% { transform: translate(7.11px, 0.65px); }
  40.62% { transform: translate(8.44px, 2.08px); }
  43.75% { transform: translate(8.91px, 4.49px); }
  46.88% { transform: translate(8.17px, 8.11px); }
  50% { transform: translate(6.02px, 12.03px); }
  53.12% { transform: translate(3.61px, 12.15px); }
  56.25% { transform: translate(1.14px, 12.2px); }
  59.38% { transform: translate(-1.32px, 12.18px); }
  62.5% { transform: translate(-3.72px, 12.1px); }
  65.62% { transform: translate(-6.01px, 10.86px); }
  68.75% { transform: translate(-7.47px, 6.66px); }
  71.88% { transform: translate(-7.79px, 3.71px); }
  75% { transform: translate(-7.29px, 1.78px); }
  78.12% { transform: translate(-6.26px, 0.63px); }
  81.25% { transform: translate(-4.97px, 0.03px); }
  84.38% { transform: translate(-3.63px, -0.21px); }
  87.5% { transform: translate(-2.4px, -0.25px); }
  90.62% { transform: translate(-1.38px, -0.18px); }
  93.75% { transform: translate(-0.63px, -0.1px); }
  96.88% { transform: translate(-0.17px, -0.03px); }
  100% { transform: none; }
}
@keyframes la-numbers-three {
  0% { transform: none; }
  3.12% { transform: translate(0.72px, -1.51px); }
  6.25% { transform: translate(1.23px, -2.69px); }
  9.38% { transform: translate(1.5px, -3.41px); }
  12.5% { transform: translate(1.57px, -3.6px); }
  15.62% { transform: translate(1.49px, -3.39px); }
  18.75% { transform: translate(1.29px, -2.86px); }
  21.88% { transform: translate(0.92px, -1.96px); }
  25% { transform: translate(0.3px, -0.61px); }
  28.12% { transform: translate(-0.55px, 0.04px); }
  31.25% { transform: translate(-1.59px, 0.09px); }
  34.38% { transform: translate(-2.85px, 0.14px); }
  37.5% { transform: translate(-4.35px, 0.18px); }
  40.62% { transform: translate(-6.08px, 0.2px); }
  43.75% { transform: translate(-8.03px, 0.18px); }
  46.88% { transform: translate(-10.17px, 0.1px); }
  50% { transform: translate(-12.49px, -1.09px); }
  53.12% { transform: translate(-14.08px, -5.82px); }
  56.25% { transform: translate(-14.14px, -9.31px); }
  59.38% { transform: translate(-12.64px, -11.45px); }
  62.5% { transform: translate(-9.67px, -12.24px); }
  65.62% { transform: translate(-5.41px, -12.14px); }
  68.75% { transform: translate(-1.57px, -12.11px); }
  71.88% { transform: translate(0.8px, -11.23px); }
  75% { transform: translate(2.02px, -9.77px); }
  78.12% { transform: translate(2.41px, -7.99px); }
  81.25% { transform: translate(2.26px, -6.14px); }
  84.38% { transform: translate(1.83px, -4.39px); }
  87.5% { transform: translate(1.29px, -2.86px); }
  90.62% { transform: translate(0.77px, -1.63px); }
  93.75% { transform: translate(0.36px, -0.74px); }
  96.88% { transform: translate(0.1px, -0.19px); }
  100% { transform: none; }
}
@keyframes la-numbers-two {
  0% { transform: none; }
  3.12% { transform: translate(0.67px, 0.04px); }
  6.25% { transform: translate(1.23px, 0.07px); }
  9.38% { transform: translate(1.58px, 0.09px); }
  12.5% { transform: translate(1.68px, 0.1px); }
  15.62% { transform: translate(1.57px, 0.09px); }
  18.75% { transform: translate(1.31px, 0.08px); }
  21.88% { transform: translate(0.88px, 0.05px); }
  25% { transform: translate(0.26px, 0.02px); }
  28.12% { transform: translate(-0.56px, -1.26px); }
  31.25% { transform: translate(-1.41px, -3.42px); }
  34.38% { transform: translate(-2.06px, -5.75px); }
  37.5% { transform: translate(-2.3px, -8.04px); }
  40.62% { transform: translate(-1.86px, -10.08px); }
  43.75% { transform: translate(-0.44px, -11.57px); }
  46.88% { transform: translate(2.26px, -12.24px); }
  50% { transform: translate(6.55px, -12.13px); }
  53.12% { transform: translate(10.83px, -12.04px); }
  56.25% { transform: translate(13.49px, -10.6px); }
  59.38% { transform: translate(14.41px, -7.81px); }
  62.5% { transform: translate(13.64px, -3.8px); }
  65.62% { transform: translate(11.5px, 0.03px); }
  68.75% { transform: translate(9.38px, 0.14px); }
  71.88% { transform: translate(7.47px, 0.19px); }
  75% { transform: translate(5.77px, 0.2px); }
  78.12% { transform: translate(4.31px, 0.18px); }
  81.25% { transform: translate(3.09px, 0.15px); }
  84.38% { transform: translate(2.09px, 0.11px); }
  87.5% { transform: translate(1.31px, 0.08px); }
  90.62% { transform: translate(0.72px, 0.05px); }
  93.75% { transform: translate(0.32px, 0.02px); }
  96.88% { transform: translate(0.08px, 0.01px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-numbers .la-numbers__one, .la-numbers .la-numbers__two, .la-numbers .la-numbers__three { animation: none !important; } }
`

export function NumbersIcon({ size = 24, animate, className, ...props }: NumbersIconProps) {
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
      className={`la-numbers${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-numbers__one" d="m10 4 2.6-1.95a.25.25 0 0 1 .4.2V10" />
      <path className="la-numbers__three" d="M16 14.535A4 4 0 0 1 18 14a2 2 0 0 1 0 4 2 2 0 0 1 0 4 4 4 0 0 1-2-.535" />
      <path className="la-numbers__two" d="M8 22H4.5a.5.5 0 0 1-.5-.5c0-2.68 4-2.932 4-5.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
    </svg>
  )
}

export default NumbersIcon
