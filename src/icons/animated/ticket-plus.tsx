import { type SVGProps, useId } from 'react'

export interface TicketPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: a second ticket comes out from behind the first; both are held out for a beat and slide together again.
const css = `
.la-ticket-plus .la-ticket-plus__fx-second { opacity: 0; }
.la-ticket-plus:hover .la-ticket-plus__ticket, .la-ticket-plus.la-on .la-ticket-plus__ticket, .la-ticket-plus:hover .la-ticket-plus__front, .la-ticket-plus.la-on .la-ticket-plus__front { animation: la-ticket-plus-ticket 1s both; }
.la-ticket-plus:hover .la-ticket-plus__fx-second, .la-ticket-plus.la-on .la-ticket-plus__fx-second { animation: la-ticket-plus-second 1s both; }
@keyframes la-ticket-plus-ticket {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 61% { transform: translate(0px, 3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-ticket-plus-second {
  0%, 18% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 61% { opacity: 1; transform: translate(0px, -3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-plus .la-ticket-plus__ticket, .la-ticket-plus .la-ticket-plus__front, .la-ticket-plus .la-ticket-plus__fx-second { animation: none !important; } }
`

export function TicketPlusIcon({ size = 24, animate, className, ...props }: TicketPlusIconProps) {
  const id = `la-ticket-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-ticket-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-ticket-plus__front" fill="#000" stroke="#000" strokeWidth={4.4} d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <path className="la-ticket-plus__fx-second" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </g>
      <g className="la-ticket-plus__ticket">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M9 12h6" />
        <path d="M12 9v6" />
      </g>
    </svg>
  )
}

export default TicketPlusIcon
