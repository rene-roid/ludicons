import { type SVGProps } from 'react'

export interface TicketPercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The price drops: the sign gives way to the discount, which climbs 10, 30, 50 as each number falls into place on
// the ticket, and the percent sign lands last.
const css = `
.la-ticket-percent .la-ticket-percent__fx-ten { opacity: 0; }
.la-ticket-percent .la-ticket-percent__fx-thirty { opacity: 0; }
.la-ticket-percent .la-ticket-percent__fx-fifty { opacity: 0; }
.la-ticket-percent:hover .la-ticket-percent__ticket, .la-ticket-percent.la-on .la-ticket-percent__ticket { animation: la-ticket-percent-ticket 1.15s both; }
.la-ticket-percent:hover .la-ticket-percent__sign, .la-ticket-percent.la-on .la-ticket-percent__sign { animation: la-ticket-percent-sign 1.15s both, la-ticket-percent-hide-sign 1.15s steps(1, end) both; }
.la-ticket-percent:hover .la-ticket-percent__fx-ten, .la-ticket-percent.la-on .la-ticket-percent__fx-ten { animation: la-ticket-percent-ten 1.15s both, la-ticket-percent-show-ten 1.15s steps(1, end) both; }
.la-ticket-percent:hover .la-ticket-percent__fx-thirty, .la-ticket-percent.la-on .la-ticket-percent__fx-thirty { animation: la-ticket-percent-thirty 1.15s both, la-ticket-percent-show-thirty 1.15s steps(1, end) both; }
.la-ticket-percent:hover .la-ticket-percent__fx-fifty, .la-ticket-percent.la-on .la-ticket-percent__fx-fifty { animation: la-ticket-percent-fifty 1.15s both, la-ticket-percent-show-fifty 1.15s steps(1, end) both; }
@keyframes la-ticket-percent-ticket {
  0%, 70.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.65%, 81.74% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-ticket-percent-sign {
  0%, 68.7% { transform: none; animation-timing-function: steps(1, end); }
  68.78% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.91%, 100% { transform: none; }
}
@keyframes la-ticket-percent-hide-sign {
  0% { opacity: 1; }
  7.83% { opacity: 0; }
  68.7% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ticket-percent-ten {
  0%, 7.83% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.65%, 100% { transform: none; }
}
@keyframes la-ticket-percent-show-ten {
  0% { opacity: 0; }
  7.83% { opacity: 1; }
  26.96% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-percent-thirty {
  0%, 26.96% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78%, 100% { transform: none; }
}
@keyframes la-ticket-percent-show-thirty {
  0% { opacity: 0; }
  26.96% { opacity: 1; }
  46.09% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-percent-fifty {
  0%, 46.09% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.91%, 100% { transform: none; }
}
@keyframes la-ticket-percent-show-fifty {
  0% { opacity: 0; }
  46.09% { opacity: 1; }
  68.7% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-percent .la-ticket-percent__ticket, .la-ticket-percent .la-ticket-percent__sign, .la-ticket-percent .la-ticket-percent__fx-ten, .la-ticket-percent .la-ticket-percent__fx-thirty, .la-ticket-percent .la-ticket-percent__fx-fifty { animation: none !important; } }
`

export function TicketPercentIcon({ size = 24, animate, className, ...props }: TicketPercentIconProps) {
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
      className={`la-ticket-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ticket-percent__ticket">
        <path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <g className="la-ticket-percent__sign">
          <path d="M9 9h.01" />
          <path d="m15 9-6 6" />
          <path d="M15 15h.01" />
        </g>
        <path className="la-ticket-percent__fx-ten" strokeWidth={1.6} d="M7.9 9.7 9.7 8.4v7.2M14.9 8.4a1.7 1.7 0 0 1 1.7 1.7v3.8a1.7 1.7 0 0 1-3.4 0v-3.8a1.7 1.7 0 0 1 1.7-1.7z" />
        <path className="la-ticket-percent__fx-thirty" strokeWidth={1.6} d="M7.2 8.4h3.1L8.7 11a2.3 2.3 0 1 1-1.8 3.6M14.9 8.4a1.7 1.7 0 0 1 1.7 1.7v3.8a1.7 1.7 0 0 1-3.4 0v-3.8a1.7 1.7 0 0 1 1.7-1.7z" />
        <path className="la-ticket-percent__fx-fifty" strokeWidth={1.6} d="M10.2 8.4H7.5l-.3 3c1.4-.7 3.4-.2 3.4 1.9 0 2.3-2.4 2.8-3.7 1.7M14.9 8.4a1.7 1.7 0 0 1 1.7 1.7v3.8a1.7 1.7 0 0 1-3.4 0v-3.8a1.7 1.7 0 0 1 1.7-1.7z" />
      </g>
    </svg>
  )
}

export default TicketPercentIcon
