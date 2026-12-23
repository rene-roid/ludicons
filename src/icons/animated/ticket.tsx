import { useId, type SVGProps } from 'react'

export interface TicketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Torn at the gate: the stub is ripped down the perforation from the top, hinging open, comes away in the
// collector's hand, and is laid back against the ticket. The two halves are stand-ins cut along the perforation.
const css = `
.la-ticket { overflow: visible; }
.la-ticket .la-ticket__fx-piece { opacity: 0; }
.la-ticket .la-ticket__main { transform-box: view-box; transform-origin: 13px 19px; }
.la-ticket .la-ticket__stub { transform-box: view-box; transform-origin: 13px 19px; }
.la-ticket:hover .la-ticket__whole, .la-ticket.la-on .la-ticket__whole { animation: la-ticket-swap 1.05s both; }
.la-ticket:hover .la-ticket__fx-piece, .la-ticket.la-on .la-ticket__fx-piece { animation: la-ticket-pieces 1.05s both; }
.la-ticket:hover .la-ticket__main, .la-ticket.la-on .la-ticket__main { animation: la-ticket-main 1.05s both; }
.la-ticket:hover .la-ticket__stub, .la-ticket.la-on .la-ticket__stub { animation: la-ticket-stub 1.05s both; }
@keyframes la-ticket-swap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-ticket-pieces {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-ticket-main {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 58% { transform: translate(-.3px, .5px) rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-ticket-stub {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  30%, 34% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  46%, 58% { transform: translate(2.2px, -.5px) rotate(17deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket .la-ticket__whole, .la-ticket .la-ticket__fx-piece, .la-ticket .la-ticket__main, .la-ticket .la-ticket__stub { animation: none !important; } }
`

export function TicketIcon({ size = 24, animate, className, ...props }: TicketIconProps) {
  const id = `la-ticket-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-ticket${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-a`}>
          <path d="M0 0h13v24H0z" />
        </clipPath>
        <clipPath id={`${id}-b`}>
          <path d="M13 0h11v24H13z" />
        </clipPath>
      </defs>
      <g className="la-ticket__whole">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2" />
        <path d="M13 17v2" />
        <path d="M13 11v2" />
      </g>
      <g className="la-ticket__main">
        <g clipPath={`url(#${id}-a)`}>
          <path className="la-ticket__fx-piece" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        </g>
        <path className="la-ticket__fx-piece" d="M13 5v2" />
        <path className="la-ticket__fx-piece" d="M13 11v2" />
        <path className="la-ticket__fx-piece" d="M13 17v2" />
      </g>
      <g className="la-ticket__stub">
        <g clipPath={`url(#${id}-b)`}>
          <path className="la-ticket__fx-piece" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        </g>
        <path className="la-ticket__fx-piece" d="M13 5v2" />
        <path className="la-ticket__fx-piece" d="M13 11v2" />
        <path className="la-ticket__fx-piece" d="M13 17v2" />
      </g>
    </svg>
  )
}

export default TicketIcon
