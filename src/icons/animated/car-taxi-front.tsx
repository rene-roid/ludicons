import { type SVGProps, useId } from 'react'

export interface CarTaxiFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// For hire: the sign on the roof lights up, a chequered band runs across the front from side to side, stays a moment
// and runs off at the other side as the sign goes out.
const css = `
.la-car-taxi-front .la-car-taxi-front__fx-checks { opacity: 0; }
.la-car-taxi-front:hover .la-car-taxi-front__light, .la-car-taxi-front.la-on .la-car-taxi-front__light { animation: la-car-taxi-front-light 1s both; }
.la-car-taxi-front:hover .la-car-taxi-front__band, .la-car-taxi-front.la-on .la-car-taxi-front__band { animation: la-car-taxi-front-band 1s both; }
.la-car-taxi-front:hover .la-car-taxi-front__fx-checks, .la-car-taxi-front.la-on .la-car-taxi-front__fx-checks { animation: la-car-taxi-front-fx-checks 1s both; }
@keyframes la-car-taxi-front-light {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 62% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { stroke-width: 2; }
}
@keyframes la-car-taxi-front-band {
  0% { transform: translateX(-17px); animation-timing-function: steps(1, end); }
  8% { transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 58% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  92% { transform: translateX(17px); animation-timing-function: steps(1, end); }
  93%, 100% { transform: none; }
}
@keyframes la-car-taxi-front-fx-checks {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-car-taxi-front .la-car-taxi-front__light, .la-car-taxi-front .la-car-taxi-front__band, .la-car-taxi-front .la-car-taxi-front__fx-checks { animation: none !important; } }
`

export function CarTaxiFrontIcon({ size = 24, animate, className, ...props }: CarTaxiFrontIconProps) {
  const id = `la-car-taxi-front-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-car-taxi-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-band`}>
          <path className="la-car-taxi-front__band" d="M4 11h16v6H4z" />
        </clipPath>
        <mask id={`${id}-lamps`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-car-taxi-front__fx-checks">
            <path className="la-car-taxi-front__band" fill="#000" stroke="none" d="M4 11h16v6H4z" />
          </g>
        </mask>
      </defs>
      <path className="la-car-taxi-front__light" d="M10 2h4" />
      <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
      <g mask={`url(#${id}-lamps)`}>
        <path d="M7 14h.01" />
        <path d="M17 14h.01" />
      </g>
      <g clipPath={`url(#${id}-band)`}>
        <path className="la-car-taxi-front__fx-checks" fill="currentColor" stroke="none" d="M4 12h2v2H4zM8 12h2v2H8zM12 12h2v2h-2zM16 12h2v2h-2zM6 14h2v2H6zM10 14h2v2h-2zM14 14h2v2h-2zM18 14h2v2h-2z" />
      </g>
      <rect width="18" height="8" x="3" y="10" rx="2" />
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  )
}

export default CarTaxiFrontIcon
