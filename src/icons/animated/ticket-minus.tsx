import { type SVGProps } from 'react'

export interface TicketMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One given up: the minus draws back and is struck again, and as it lands the ticket breaks up into dashes, an empty
// place; after a beat it closes up whole again.
const css = `
.la-ticket-minus:hover .la-ticket-minus__minus, .la-ticket-minus.la-on .la-ticket-minus__minus { animation: la-ticket-minus-minus 1s both; }
.la-ticket-minus:hover .la-ticket-minus__ticket, .la-ticket-minus.la-on .la-ticket-minus__ticket { animation: la-ticket-minus-ticket 1s both; }
@keyframes la-ticket-minus-minus {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  30%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-ticket-minus-ticket {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29% { stroke-width: 2; stroke-dasharray: 4.464 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 64% { stroke-width: 1.5; stroke-dasharray: 1.6 2.864; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { stroke-width: 2; stroke-dasharray: 4.464 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-minus .la-ticket-minus__minus, .la-ticket-minus .la-ticket-minus__ticket { animation: none !important; } }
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
      <path className="la-ticket-minus__ticket" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path className="la-ticket-minus__minus" pathLength={1} d="M9 12h6" />
    </svg>
  )
}

export default TicketMinusIcon
