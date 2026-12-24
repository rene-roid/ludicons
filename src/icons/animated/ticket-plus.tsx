import { type SVGProps, useId } from 'react'

export interface TicketPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more, please: the plus is pressed like a button, and a second ticket shoots up from behind the first one and
// stands there fanned out before it slides back.
const css = `
.la-ticket-plus .la-ticket-plus__mark { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-plus .la-ticket-plus__fx-second { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-plus:hover .la-ticket-plus__ticket, .la-ticket-plus.la-on .la-ticket-plus__ticket { animation: la-ticket-plus-ticket 1.1s both; }
.la-ticket-plus:hover .la-ticket-plus__cover, .la-ticket-plus.la-on .la-ticket-plus__cover { animation: la-ticket-plus-ticket 1.1s both; }
.la-ticket-plus:hover .la-ticket-plus__mark, .la-ticket-plus.la-on .la-ticket-plus__mark { animation: la-ticket-plus-mark 1.1s both; }
.la-ticket-plus:hover .la-ticket-plus__fx-second, .la-ticket-plus.la-on .la-ticket-plus__fx-second { animation: la-ticket-plus-second 1.1s both, la-ticket-plus-show-second 1.1s steps(1, end) both; }
@keyframes la-ticket-plus-ticket {
  0%, 17.27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 65.45% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09%, 100% { transform: none; }
}
@keyframes la-ticket-plus-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.82%, 17.27% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.09% { transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.27%, 100% { transform: none; }
}
@keyframes la-ticket-plus-second {
  0%, 17.27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.73%, 65.45% { transform: translateY(-1.3px) rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.36%, 100% { transform: none; }
}
@keyframes la-ticket-plus-show-second {
  0% { opacity: 0; }
  18.18% { opacity: 1; }
  80.91% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-plus .la-ticket-plus__ticket, .la-ticket-plus .la-ticket-plus__cover, .la-ticket-plus .la-ticket-plus__mark, .la-ticket-plus .la-ticket-plus__fx-second { animation: none !important; } }
`

export function TicketPlusIcon({ size = 24, animate, className, ...props }: TicketPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-ticket-plus-behind-${uid}`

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
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-ticket-plus__cover" fill="black" stroke="black" strokeWidth={5} d="M2 5h20v14H2z" />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <path className="la-ticket-plus__fx-second" fill="currentColor" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </g>
      <g className="la-ticket-plus__ticket">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <g className="la-ticket-plus__mark">
          <path d="M9 12h6" />
          <path d="M12 9v6" />
        </g>
      </g>
    </svg>
  )
}

export default TicketPlusIcon
