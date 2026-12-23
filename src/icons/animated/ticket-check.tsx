import type { SVGProps } from 'react'

export interface TicketCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped down on the counter: the ticket is lifted at a tilt and slapped down flat; the tick is pulled back
// on the way up and flicked out as it lands.
const css = `
.la-ticket-check .la-ticket-check__ticket { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-check:hover .la-ticket-check__ticket, .la-ticket-check.la-on .la-ticket-check__ticket { animation: la-ticket-check-slap 1s both; }
.la-ticket-check:hover .la-ticket-check__mark, .la-ticket-check.la-on .la-ticket-check__mark { animation: la-ticket-check-tick 1s both; }
@keyframes la-ticket-check-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(-2px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 48% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-ticket-check-tick {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 38% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  52%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-check .la-ticket-check__ticket, .la-ticket-check .la-ticket-check__mark { animation: none !important; } }
`

export function TicketCheckIcon({ size = 24, animate, className, ...props }: TicketCheckIconProps) {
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
      className={`la-ticket-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ticket-check__ticket">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path className="la-ticket-check__mark" pathLength={1} d="m9 12 2 2 4-4" />
      </g>
    </svg>
  )
}

export default TicketCheckIcon
