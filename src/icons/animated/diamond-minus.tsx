import { type SVGProps, useId } from 'react'

export interface DiamondMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Knocked over: the minus draws back and jabs its end into the right corner, and the diamond topples over onto its
// flat side, a square for a beat with the minus still level; as it slaps down the ink spreads from the minus until
// the gem is solid, and closes back into it as the gem is heaved on up onto its next point (shared by diamond-*).
const css = `
.la-diamond-minus .la-diamond-minus__gem { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-minus .la-diamond-minus__fx-ink { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-minus:hover .la-diamond-minus__gem, .la-diamond-minus.la-on .la-diamond-minus__gem { animation: la-diamond-minus-gem 1s both; }
.la-diamond-minus:hover .la-diamond-minus__minus, .la-diamond-minus.la-on .la-diamond-minus__minus { animation: la-diamond-minus-minus 1s both; }
.la-diamond-minus:hover .la-diamond-minus__fx-ink, .la-diamond-minus.la-on .la-diamond-minus__fx-ink { animation: la-diamond-minus-show-ink 1s both; }
@keyframes la-diamond-minus-gem {
  0% { transform: none; animation-timing-function: linear; }
  2.8% { transform: translate(0px, 0px) rotate(-0.73deg); animation-timing-function: linear; }
  5.6% { transform: translate(0px, 0.01px) rotate(-2.99deg); animation-timing-function: linear; }
  8.4% { transform: translate(0px, 0.04px) rotate(-6.01deg); animation-timing-function: linear; }
  11.2% { transform: translate(0px, 0.08px) rotate(-8.27deg); animation-timing-function: linear; }
  14% { transform: translate(0px, 0.09px) rotate(-9deg); animation-timing-function: linear; }
  17.1% { transform: translate(0px, 0.08px) rotate(-8.39deg); animation-timing-function: linear; }
  20.3% { transform: translate(0px, 0.05px) rotate(-6.43deg); animation-timing-function: linear; }
  23.4% { transform: translate(0px, 0.01px) rotate(-3.09deg); animation-timing-function: linear; }
  26.6% { transform: translate(0px, 0.01px) rotate(2.08deg); animation-timing-function: linear; }
  29.7% { transform: translate(0px, 0.1px) rotate(9.21deg); animation-timing-function: linear; }
  32.9% { transform: translate(0px, 0.46px) rotate(19.97deg); animation-timing-function: linear; }
  36%, 54% { transform: translate(0px, 2.23px) rotate(45deg); animation-timing-function: linear; }
  57% { transform: translate(0px, 2.15px) rotate(45.89deg); animation-timing-function: linear; }
  60% { transform: translate(0px, 1.9px) rotate(48.67deg); animation-timing-function: linear; }
  63% { transform: translate(0px, 1.5px) rotate(53.43deg); animation-timing-function: linear; }
  66% { transform: translate(0px, 1.03px) rotate(59.93deg); animation-timing-function: linear; }
  69% { transform: translate(0px, 0.59px) rotate(67.5deg); animation-timing-function: linear; }
  72% { transform: translate(0px, 0.27px) rotate(75.07deg); animation-timing-function: linear; }
  75% { transform: translate(0px, 0.09px) rotate(81.57deg); animation-timing-function: linear; }
  78% { transform: translate(0px, 0.03px) rotate(86.33deg); animation-timing-function: linear; }
  81% { transform: translate(0px, 0.01px) rotate(89.11deg); animation-timing-function: linear; }
  84%, 99% { transform: translate(0px, 0.01px) rotate(90deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@keyframes la-diamond-minus-minus {
  0% { transform: none; animation-timing-function: linear; }
  2.8% { transform: translate(-0.24px, 0px); animation-timing-function: linear; }
  5.6% { transform: translate(-0.96px, 0.01px); animation-timing-function: linear; }
  8.4% { transform: translate(-1.85px, 0.04px); animation-timing-function: linear; }
  11.2% { transform: translate(-2.4px, 0.08px); animation-timing-function: linear; }
  14% { transform: translate(-2.48px, 0.09px); animation-timing-function: linear; }
  17.1% { transform: translate(-2.08px, 0.08px); animation-timing-function: linear; }
  20.3% { transform: translate(-1.05px, 0.05px); animation-timing-function: linear; }
  23.4% { transform: translate(1.17px, 0.01px); animation-timing-function: linear; }
  24% { transform: translate(2.6px, 0.01px); animation-timing-function: linear; }
  26.6% { transform: translate(1.74px, 0.01px); animation-timing-function: linear; }
  29.7% { transform: translate(0.89px, 0.1px); animation-timing-function: linear; }
  32.9% { transform: translate(0.26px, 0.46px); animation-timing-function: linear; }
  36%, 54% { transform: translate(0px, 2.23px); animation-timing-function: linear; }
  57% { transform: translate(0px, 2.15px); animation-timing-function: linear; }
  60% { transform: translate(0px, 1.9px); animation-timing-function: linear; }
  63% { transform: translate(0px, 1.5px); animation-timing-function: linear; }
  66% { transform: translate(0px, 1.03px); animation-timing-function: linear; }
  69% { transform: translate(0px, 0.59px); animation-timing-function: linear; }
  72% { transform: translate(0px, 0.27px); animation-timing-function: linear; }
  75% { transform: translate(0px, 0.09px); animation-timing-function: linear; }
  78% { transform: translate(0px, 0.03px); animation-timing-function: linear; }
  81%, 100% { transform: none; }
}
@keyframes la-diamond-minus-show-ink {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  35.6% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 57% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: scale(.62); animation-timing-function: steps(1, end); }
  66.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-minus .la-diamond-minus__gem, .la-diamond-minus .la-diamond-minus__minus, .la-diamond-minus .la-diamond-minus__fx-ink { animation: none !important; } }
`

export function DiamondMinusIcon({ size = 24, animate, className, ...props }: DiamondMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-diamond-minus-cut-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-diamond-minus__minus" stroke="#000" d="M8 12h8" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-diamond-minus-dry-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-diamond-minus__gem">
            <path className="la-diamond-minus__fx-ink" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-diamond-minus-cut-${uid})`}>
        <g className="la-diamond-minus__gem">
          <path className="la-diamond-minus__fx-ink" fill="currentColor" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </g>
      </g>
      <path className="la-diamond-minus__gem" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      <g mask={`url(#la-diamond-minus-dry-${uid})`}>
        <path className="la-diamond-minus__minus" d="M8 12h8" />
      </g>
    </svg>
  )
}

export default DiamondMinusIcon
