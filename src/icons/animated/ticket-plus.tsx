import { type SVGProps, useId } from 'react'

export interface TicketPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more, please: the plus is pressed like a button and the ticket fills up solid from it, and there turn out to be
// two of them, a new black one that slides down in front and the old one behind it, moving up; they are held out like
// that, then pushed together again and the ink clears from the middle.
const css = `
.la-ticket-plus .la-ticket-plus__mark, .la-ticket-plus .la-ticket-plus__fx-ink, .la-ticket-plus .la-ticket-plus__fx-hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-plus .la-ticket-plus__fx-ink, .la-ticket-plus .la-ticket-plus__fx-hole { transform: scale(0); }
.la-ticket-plus .la-ticket-plus__fx-second { opacity: 0; }
.la-ticket-plus:hover .la-ticket-plus__ticket, .la-ticket-plus.la-on .la-ticket-plus__ticket { animation: la-ticket-plus-ticket 1.3s both; }
.la-ticket-plus:hover .la-ticket-plus__front, .la-ticket-plus.la-on .la-ticket-plus__front { animation: la-ticket-plus-ticket 1.3s both; }
.la-ticket-plus:hover .la-ticket-plus__fx-second, .la-ticket-plus.la-on .la-ticket-plus__fx-second { animation: la-ticket-plus-show-second 1.3s both; }
.la-ticket-plus:hover .la-ticket-plus__mark, .la-ticket-plus.la-on .la-ticket-plus__mark { animation: la-ticket-plus-mark 1.3s both; }
.la-ticket-plus:hover .la-ticket-plus__fx-ink, .la-ticket-plus.la-on .la-ticket-plus__fx-ink { animation: la-ticket-plus-show-ink 1.3s both; }
.la-ticket-plus:hover .la-ticket-plus__fx-hole, .la-ticket-plus.la-on .la-ticket-plus__fx-hole { animation: la-ticket-plus-show-hole 1.3s both; }
@keyframes la-ticket-plus-ticket {
  0%, 26.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.54%, 66.15% { transform: translateY(3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.54%, 100% { transform: none; }
}
@keyframes la-ticket-plus-show-second {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  26.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.54%, 66.15% { opacity: 1; transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-ticket-plus-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.23%, 13.85% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.85%, 81.54% { transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.62%, 100% { transform: none; }
}
@keyframes la-ticket-plus-show-ink {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  14.62% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.62% { transform: none; animation-timing-function: steps(1, end); }
  96.15%, 100% { transform: scale(0); }
}
@keyframes la-ticket-plus-show-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  82.31% { transform: scale(.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38% { transform: none; animation-timing-function: steps(1, end); }
  96.92%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-plus .la-ticket-plus__ticket, .la-ticket-plus .la-ticket-plus__front, .la-ticket-plus .la-ticket-plus__fx-second, .la-ticket-plus .la-ticket-plus__mark, .la-ticket-plus .la-ticket-plus__fx-ink, .la-ticket-plus .la-ticket-plus__fx-hole { animation: none !important; } }
`

export function TicketPlusIcon({ size = 24, animate, className, ...props }: TicketPlusIconProps) {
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
      className={`la-ticket-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-ticket-plus-paper-${uid}`}>
          <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-ticket-plus-behind-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-ticket-plus__front" fill="#000" stroke="#000" strokeWidth={4.6} d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-ticket-plus-dry-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-ticket-plus__fx-ink" cx="12" cy="12" r="12" fill="#000" stroke="none" />
          <circle className="la-ticket-plus__fx-hole" cx="12" cy="12" r="12.2" fill="#fff" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-ticket-plus-wet-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-ticket-plus__fx-hole" cx="12" cy="12" r="12.2" fill="#000" stroke="none" />
          <g className="la-ticket-plus__mark" stroke="#000">
            <path d="M9 12h6" />
            <path d="M12 9v6" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-ticket-plus-behind-${uid})`}>
        <path className="la-ticket-plus__fx-second" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </g>
      <g className="la-ticket-plus__ticket">
        <g mask={`url(#la-ticket-plus-dry-${uid})`}>
          <g className="la-ticket-plus__mark">
            <path d="M9 12h6" />
            <path d="M12 9v6" />
          </g>
        </g>
        <g mask={`url(#la-ticket-plus-wet-${uid})`}>
          <g clipPath={`url(#la-ticket-plus-paper-${uid})`}>
            <circle className="la-ticket-plus__fx-ink" cx="12" cy="12" r="12" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </g>
    </svg>
  )
}

export default TicketPlusIcon
