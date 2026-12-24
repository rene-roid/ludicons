import { type SVGProps, useId } from 'react'

export interface DiamondIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Over it goes: balanced on its point, the diamond leans back, topples over and slaps down flat on its side, a square
// for a beat, and the slap sends the ink splashing up it until it is solid; then it is heaved on up onto its next
// point and the ink, which keeps its level, runs out at the bottom.
const css = `
.la-diamond .la-diamond__gem { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond .la-diamond__fx-ink { opacity: 0; }
.la-diamond:hover .la-diamond__gem, .la-diamond.la-on .la-diamond__gem { animation: la-diamond-gem 1s both; }
.la-diamond:hover .la-diamond__level, .la-diamond.la-on .la-diamond__level { animation: la-diamond-level 1s both; }
.la-diamond:hover .la-diamond__fx-ink, .la-diamond.la-on .la-diamond__fx-ink { animation: la-diamond-show-ink 1s both; }
@keyframes la-diamond-gem {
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
@keyframes la-diamond-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  35.4%, 35.6% { transform: translateY(20px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  78% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-diamond-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.5% { opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-diamond .la-diamond__gem, .la-diamond .la-diamond__level, .la-diamond .la-diamond__fx-ink { animation: none !important; } }
`

export function DiamondIcon({ size = 24, animate, className, ...props }: DiamondIconProps) {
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
      className={`la-diamond${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-diamond-level-${uid}`}>
          <path className="la-diamond__level" d="M0 3h24v24H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-diamond-level-${uid})`}>
        <g className="la-diamond__gem">
          <path className="la-diamond__fx-ink" fill="currentColor" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </g>
      </g>
      <path className="la-diamond__gem" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
    </svg>
  )
}

export default DiamondIcon
