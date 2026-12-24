import { type SVGProps, useId } from 'react'

export interface CreditCardXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Declined: the X lifts off and is slammed back onto the card, which snaps in two down a jagged crack; the halves
// then fit together again.
const css = `
.la-credit-card-x { overflow: visible; }
.la-credit-card-x__x { transform-box: view-box; transform-origin: 19px 17px; }
.la-credit-card-x__fx-left, .la-credit-card-x__fx-right { opacity: 0; }
.la-credit-card-x__fx-left, .la-credit-card-x__fx-right, .la-credit-card-x__ride { transform-box: view-box; transform-origin: 10.8px 19px; }
.la-credit-card-x__fx-solid { opacity: 0; }
.la-credit-card-x:hover .la-credit-card-x__fx-solid, .la-credit-card-x.la-on .la-credit-card-x__fx-solid { opacity: 1; }
.la-credit-card-x:hover .la-credit-card-x__card, .la-credit-card-x.la-on .la-credit-card-x__card { animation: la-credit-card-x-card 1.15s both; }
.la-credit-card-x:hover .la-credit-card-x__fx-left, .la-credit-card-x.la-on .la-credit-card-x__fx-left { animation: la-credit-card-x-left 1.15s both; }
.la-credit-card-x:hover .la-credit-card-x__fx-right, .la-credit-card-x.la-on .la-credit-card-x__fx-right { animation: la-credit-card-x-right 1.15s both; }
.la-credit-card-x:hover .la-credit-card-x__ride, .la-credit-card-x.la-on .la-credit-card-x__ride { animation: la-credit-card-x-ride 1.15s both; }
.la-credit-card-x:hover .la-credit-card-x__x, .la-credit-card-x.la-on .la-credit-card-x__x { animation: la-credit-card-x-x 1.15s both; }
@keyframes la-credit-card-x-card {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  84% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-credit-card-x-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; transform: translate(-1.4px, 0.5px) rotate(-8deg); }
  66% { opacity: 1; transform: translate(-1.4px, 0.5px) rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84% { opacity: 1; transform: none; }
  95% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-credit-card-x-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; transform: translate(1.4px, 0.5px) rotate(8deg); }
  66% { opacity: 1; transform: translate(1.4px, 0.5px) rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84% { opacity: 1; transform: none; }
  95% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-credit-card-x-ride {
  0% { transform: none; animation-timing-function: steps(1, end); }
  32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(1.4px, 0.5px) rotate(8deg); }
  66% { transform: translate(1.4px, 0.5px) rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  84% { transform: none; }
  95% { transform: none; }
  100% { transform: none; }
}
@keyframes la-credit-card-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { transform: translate(-1px, -6px) rotate(-24deg); }
  23% { transform: translate(-1px, -6px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-x .la-credit-card-x__card, .la-credit-card-x .la-credit-card-x__fx-left, .la-credit-card-x .la-credit-card-x__fx-right, .la-credit-card-x .la-credit-card-x__ride, .la-credit-card-x .la-credit-card-x__x { animation: none !important; } }
`

export function CreditCardXIcon({ size = 24, animate, className, ...props }: CreditCardXIconProps) {
  const id = `la-credit-card-x-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-credit-card-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M2 10h20M6 14h2" stroke="#000" />
          <path d="m16.5 14.5 5 5M21.5 14.5l-5 5" stroke="#000" strokeWidth={6} />
        </mask>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-credit-card-x__x" d="m16.5 14.5 5 5M21.5 14.5l-5 5" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <g className="la-credit-card-x__card">
          <path d="M12.5 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.5" />
          <path d="M2 10h20" />
          <path d="M6 14h2" />
        </g>
      </g>
      <g className="la-credit-card-x__fx-left">
        <g mask={`url(#${id}-cut)`}>
          <path className="la-credit-card-x__fx-solid" fill="currentColor" stroke="none" d="M4 4H12.6L9.4 8.6 12.6 12 9 15.4 11 20H4a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
        </g>
      </g>
      <g className="la-credit-card-x__fx-right">
        <g mask={`url(#${id}-cut)`}>
          <path className="la-credit-card-x__fx-solid" fill="currentColor" stroke="none" d="M20 4H12.6L9.4 8.6 12.6 12 9 15.4 11 20H20a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3z" />
        </g>
      </g>
      <g className="la-credit-card-x__ride">
        <g className="la-credit-card-x__x">
          <path d="m16.5 14.5 5 5" />
          <path d="m21.5 14.5-5 5" />
        </g>
      </g>
    </svg>
  )
}

export default CreditCardXIcon
