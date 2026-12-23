import type { SVGProps } from 'react'

export interface TicketPercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped down on the counter: the ticket is lifted at a tilt and slapped down flat; the percent sign winds back
// on the way up and is thrown half a turn round as it lands, like a price being dialled down.
const css = `
.la-ticket-percent .la-ticket-percent__ticket { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-percent .la-ticket-percent__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-percent:hover .la-ticket-percent__ticket, .la-ticket-percent.la-on .la-ticket-percent__ticket { animation: la-ticket-percent-slap 1s both; }
.la-ticket-percent:hover .la-ticket-percent__sign, .la-ticket-percent.la-on .la-ticket-percent__sign { animation: la-ticket-percent-dial 1s both; }
@keyframes la-ticket-percent-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(-2px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 48% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-ticket-percent-dial {
  0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 32% { transform: rotate(-45deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  60%, 99% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-percent .la-ticket-percent__ticket, .la-ticket-percent .la-ticket-percent__sign { animation: none !important; } }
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
      </g>
    </svg>
  )
}

export default TicketPercentIcon
