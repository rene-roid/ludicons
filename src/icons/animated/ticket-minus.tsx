import type { SVGProps } from 'react'

export interface TicketMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped down on the counter: the ticket is lifted at a tilt and slapped down flat; the minus slides down
// the tilt against one notch, and the slap shoots it along its line into the other one, which knocks the ticket on.
const css = `
.la-ticket-minus .la-ticket-minus__ticket { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-minus:hover .la-ticket-minus__ticket, .la-ticket-minus.la-on .la-ticket-minus__ticket { animation: la-ticket-minus-slap 1s both; }
.la-ticket-minus:hover .la-ticket-minus__mark, .la-ticket-minus.la-on .la-ticket-minus__mark { animation: la-ticket-minus-strike 1s both; }
@keyframes la-ticket-minus-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(-2px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 46.9% { transform: translateY(2.5px); animation-timing-function: linear; }
  47%, 58% { transform: translate(1px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-ticket-minus-strike {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  24%, 38% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 58% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-minus .la-ticket-minus__ticket, .la-ticket-minus .la-ticket-minus__mark { animation: none !important; } }
`

export function TicketMinusIcon({ size = 24, animate, className, ...props }: TicketMinusIconProps) {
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
      <g className="la-ticket-minus__ticket">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path className="la-ticket-minus__mark" d="M9 12h6" />
      </g>
    </svg>
  )
}

export default TicketMinusIcon
