import { type SVGProps, useId } from 'react'

export interface DiamondPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added up: the plus hops, and as the diamond topples over onto its flat side, a square for a beat (shared by
// diamond-*), it lands right in the middle with a thump and the gem fills up solid from it; the ink runs back into
// the plus as the gem is heaved on up onto its next point.
const css = `
.la-diamond-plus .la-diamond-plus__gem { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-plus .la-diamond-plus__fx-ink { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-plus .la-diamond-plus__fx-ink { transform: scale(0); }
.la-diamond-plus:hover .la-diamond-plus__gem, .la-diamond-plus.la-on .la-diamond-plus__gem { animation: la-diamond-plus-topple 1s both; }
.la-diamond-plus:hover .la-diamond-plus__plus, .la-diamond-plus.la-on .la-diamond-plus__plus { animation: la-diamond-plus-thump 1s both; }
.la-diamond-plus:hover .la-diamond-plus__fx-ink, .la-diamond-plus.la-on .la-diamond-plus__fx-ink { animation: la-diamond-plus-fill 1s both; }
@keyframes la-diamond-plus-topple {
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
@keyframes la-diamond-plus-thump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: translate(0px, -2.6px); animation-timing-function: linear; }
  29% { transform: translate(0px, -2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translate(0px, 2.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(0px, 2.23px); animation-timing-function: linear; }
  54% { transform: translate(0px, 2.23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-diamond-plus-fill {
  0% { transform: scale(0); animation-timing-function: linear; }
  35.5% { transform: scale(0); animation-timing-function: steps(1, end); }
  35.6% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: none; animation-timing-function: linear; }
  57% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: scale(.62); animation-timing-function: steps(1, end); }
  66.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-plus .la-diamond-plus__gem, .la-diamond-plus .la-diamond-plus__plus, .la-diamond-plus .la-diamond-plus__fx-ink { animation: none !important; } }
`

export function DiamondPlusIcon({ size = 24, animate, className, ...props }: DiamondPlusIconProps) {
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
      className={`la-diamond-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-diamond-plus-cross-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-diamond-plus__plus" stroke="#000">
            <path d="M8 12h8" />
            <path d="M12 8v8" />
          </g>
        </mask>
        <mask id={`la-diamond-plus-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-diamond-plus__gem">
            <path className="la-diamond-plus__fx-ink" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-diamond-plus-cross-${uid})`}>
        <g className="la-diamond-plus__gem">
          <path className="la-diamond-plus__fx-ink" fill="currentColor" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </g>
      </g>
      <path className="la-diamond-plus__gem" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      <g mask={`url(#la-diamond-plus-dry-${uid})`}>
        <g className="la-diamond-plus__plus">
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </g>
      </g>
    </svg>
  )
}

export default DiamondPlusIcon
