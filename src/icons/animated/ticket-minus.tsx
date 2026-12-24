import { type SVGProps, useId } from 'react'

export interface TicketMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Punched: the minus is lifted off, then driven straight down through the ticket, which turns solid with a slot
// cut in it, while the punched-out piece drops out underneath; then it goes back in.
const css = `
.la-ticket-minus .la-ticket-minus__fx-solid { opacity: 0; }
.la-ticket-minus:hover .la-ticket-minus__ticket, .la-ticket-minus.la-on .la-ticket-minus__ticket { animation: la-ticket-minus-ticket 1.15s both; }
.la-ticket-minus:hover .la-ticket-minus__mark, .la-ticket-minus.la-on .la-ticket-minus__mark { animation: la-ticket-minus-mark 1.15s both; }
.la-ticket-minus:hover .la-ticket-minus__fx-solid, .la-ticket-minus.la-on .la-ticket-minus__fx-solid { animation: la-ticket-minus-show-solid 1.15s steps(1, end) both; }
@keyframes la-ticket-minus-ticket {
  0%, 28.26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.48%, 39.57% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.35%, 100% { transform: none; }
}
@keyframes la-ticket-minus-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.52%, 22.61% { transform: translateY(-10.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.04% { transform: translateY(10.4px); }
  67.83% { transform: translateY(10.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.87%, 100% { transform: none; }
}
@keyframes la-ticket-minus-show-solid {
  0% { opacity: 0; }
  29.57% { opacity: 1; }
  80.87% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-minus .la-ticket-minus__ticket, .la-ticket-minus .la-ticket-minus__mark, .la-ticket-minus .la-ticket-minus__fx-solid { animation: none !important; } }
`

export function TicketMinusIcon({ size = 24, animate, className, ...props }: TicketMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-ticket-minus-slot-${uid}`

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
      className={`la-ticket-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="black" strokeWidth={3} d="M9 12h6" />
        </mask>
      </defs>
      <g className="la-ticket-minus__ticket">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <g mask={`url(#${slotId})`}>
          <path className="la-ticket-minus__fx-solid" fill="currentColor" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        </g>
      </g>
      <path className="la-ticket-minus__mark" d="M9 12h6" />
    </svg>
  )
}

export default TicketMinusIcon
