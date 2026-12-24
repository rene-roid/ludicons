import { type SVGProps, useId } from 'react'

export interface DiamondPercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Percent means divide: the diamond topples over onto its flat side and the percent sign goes with it, a level
// division sign for a beat, and the slap fills the square round it solid, so it stands there in white; then the ink
// runs back into the sign as the diamond is heaved up onto its next point, and the sign swings on round, its two dots
// trading places.
const css = `
.la-diamond-percent .la-diamond-percent__gem { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-percent .la-diamond-percent__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-percent .la-diamond-percent__fx-ink { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-percent:hover .la-diamond-percent__gem, .la-diamond-percent.la-on .la-diamond-percent__gem { animation: la-diamond-percent-gem 1s both; }
.la-diamond-percent:hover .la-diamond-percent__sign, .la-diamond-percent.la-on .la-diamond-percent__sign { animation: la-diamond-percent-sign 1s both; }
.la-diamond-percent:hover .la-diamond-percent__fx-ink, .la-diamond-percent.la-on .la-diamond-percent__fx-ink { animation: la-diamond-percent-show-ink 1s both; }
@keyframes la-diamond-percent-gem {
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
@keyframes la-diamond-percent-sign {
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
  57% { transform: translate(0px, 2.15px) rotate(47.66deg); animation-timing-function: linear; }
  60% { transform: translate(0px, 1.9px) rotate(56.02deg); animation-timing-function: linear; }
  63% { transform: translate(0px, 1.5px) rotate(70.3deg); animation-timing-function: linear; }
  66% { transform: translate(0px, 1.03px) rotate(89.8deg); animation-timing-function: linear; }
  69% { transform: translate(0px, 0.59px) rotate(112.5deg); animation-timing-function: linear; }
  72% { transform: translate(0px, 0.27px) rotate(135.2deg); animation-timing-function: linear; }
  75% { transform: translate(0px, 0.09px) rotate(154.7deg); animation-timing-function: linear; }
  78% { transform: translate(0px, 0.03px) rotate(168.98deg); animation-timing-function: linear; }
  81% { transform: translate(0px, 0.01px) rotate(177.34deg); animation-timing-function: linear; }
  84%, 99% { transform: translate(0px, 0.01px) rotate(180deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@keyframes la-diamond-percent-show-ink {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  35.6% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 57% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: scale(.62); animation-timing-function: steps(1, end); }
  66.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-percent .la-diamond-percent__gem, .la-diamond-percent .la-diamond-percent__sign, .la-diamond-percent .la-diamond-percent__fx-ink { animation: none !important; } }
`

export function DiamondPercentIcon({ size = 24, animate, className, ...props }: DiamondPercentIconProps) {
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
      className={`la-diamond-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-diamond-percent-cut-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-diamond-percent__sign" stroke="#000">
            <path d="M9.2 9.2h.01" />
            <path d="m14.5 9.5-5 5" />
            <path d="M14.7 14.8h.01" />
          </g>
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-diamond-percent-dry-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-diamond-percent__gem">
            <path className="la-diamond-percent__fx-ink" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-diamond-percent-cut-${uid})`}>
        <g className="la-diamond-percent__gem">
          <path className="la-diamond-percent__fx-ink" fill="currentColor" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </g>
      </g>
      <path className="la-diamond-percent__gem" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
      <g mask={`url(#la-diamond-percent-dry-${uid})`}>
        <g className="la-diamond-percent__sign">
          <path d="M9.2 9.2h.01" />
          <path d="m14.5 9.5-5 5" />
          <path d="M14.7 14.8h.01" />
        </g>
      </g>
    </svg>
  )
}

export default DiamondPercentIcon
