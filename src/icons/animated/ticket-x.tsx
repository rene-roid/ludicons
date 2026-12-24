import { type SVGProps, useId } from 'react'

export interface TicketXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Refused: a rubber stamp comes down on the ticket, presses hard, and lifts off again to leave a heavy X, which
// dries to its normal weight.
const css = `
.la-ticket-x .la-ticket-x__fx-stamp { opacity: 0; transform-box: view-box; transform-origin: 12px 6px; }
.la-ticket-x .la-ticket-x__halo { transform: scale(0); transform-box: view-box; transform-origin: 12px 6px; }
.la-ticket-x:hover .la-ticket-x__ticket, .la-ticket-x.la-on .la-ticket-x__ticket { animation: la-ticket-x-ticket 1.15s both; }
.la-ticket-x:hover .la-ticket-x__mark, .la-ticket-x.la-on .la-ticket-x__mark { animation: la-ticket-x-mark 1.15s both, la-ticket-x-hide-mark 1.15s steps(1, end) both; }
.la-ticket-x:hover .la-ticket-x__fx-stamp, .la-ticket-x.la-on .la-ticket-x__fx-stamp { animation: la-ticket-x-stamp 1.15s both, la-ticket-x-show-stamp 1.15s steps(1, end) both; }
.la-ticket-x:hover .la-ticket-x__halo, .la-ticket-x.la-on .la-ticket-x__halo { animation: la-ticket-x-halo 1.15s both; }
@keyframes la-ticket-x-ticket {
  0%, 33.04% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.26%, 44.35% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.13%, 100% { transform: none; }
}
@keyframes la-ticket-x-mark {
  0%, 37.39% { stroke-width: 2; animation-timing-function: steps(1, end); }
  37.48%, 66.09% { stroke-width: 2.9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48%, 100% { stroke-width: 2; }
}
@keyframes la-ticket-x-hide-mark {
  0% { opacity: 1; }
  7.83% { opacity: 0; }
  45.22% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ticket-x-stamp {
  0%, 9.57% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.13%, 26.09% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.78%, 43.48% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.13%, 63.48% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.04%, 100% { transform: scale(.4); }
}
@keyframes la-ticket-x-show-stamp {
  0% { opacity: 0; }
  9.57% { opacity: 1; }
  73.04% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-x-halo {
  0%, 9.57% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.13%, 26.09% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.78%, 43.48% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.13%, 63.48% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.04%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-x .la-ticket-x__ticket, .la-ticket-x .la-ticket-x__mark, .la-ticket-x .la-ticket-x__fx-stamp, .la-ticket-x .la-ticket-x__halo { animation: none !important; } }
`

export function TicketXIcon({ size = 24, animate, className, ...props }: TicketXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-ticket-x-gap-${uid}`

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
      className={`la-ticket-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gapId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-ticket-x__halo" fill="black" stroke="black" strokeWidth={3} d="M9.7 2.5a2.3 2.3 0 0 1 4.6 0c0 .9-.7 1.3-.7 2.2H16a1.5 1.5 0 0 1 1.5 1.5v1.2h-11V6.2A1.5 1.5 0 0 1 8 4.7h2.4c0-.9-.7-1.3-.7-2.2z" />
        </mask>
      </defs>
      <g mask={`url(#${gapId})`}>
        <g className="la-ticket-x__ticket">
          <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <g className="la-ticket-x__mark">
            <path d="m9.5 14.5 5-5" />
            <path d="m9.5 9.5 5 5" />
          </g>
        </g>
      </g>
      <path className="la-ticket-x__fx-stamp" fill="currentColor" stroke="none" d="M9.7 2.5a2.3 2.3 0 0 1 4.6 0c0 .9-.7 1.3-.7 2.2H16a1.5 1.5 0 0 1 1.5 1.5v1.2h-11V6.2A1.5 1.5 0 0 1 8 4.7h2.4c0-.9-.7-1.3-.7-2.2z" />
    </svg>
  )
}

export default TicketXIcon
