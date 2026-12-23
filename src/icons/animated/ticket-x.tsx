import type { SVGProps } from 'react'

export interface TicketXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped down on the counter: the ticket is lifted at a tilt and slapped down flat; the X, thrown up off it at a tilt,
// lands a beat later like a rubber stamp and knocks the ticket down again.
const css = `
.la-ticket-x .la-ticket-x__ticket { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-x .la-ticket-x__mark { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-x:hover .la-ticket-x__ticket, .la-ticket-x.la-on .la-ticket-x__ticket { animation: la-ticket-x-slap 1s both; }
.la-ticket-x:hover .la-ticket-x__mark, .la-ticket-x.la-on .la-ticket-x__mark { animation: la-ticket-x-stamp 1s both; }
.la-ticket-x:hover .la-ticket-x__jolt, .la-ticket-x.la-on .la-ticket-x__jolt { animation: la-ticket-x-jolt 1s both; }
@keyframes la-ticket-x-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(-2px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 48% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-ticket-x-stamp {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26%, 40% { transform: translateY(-1px) rotate(-28deg) scale(1.35); stroke-width: 1.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-ticket-x-jolt {
  0%, 49% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  53%, 58% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-x .la-ticket-x__ticket, .la-ticket-x .la-ticket-x__mark, .la-ticket-x .la-ticket-x__jolt { animation: none !important; } }
`

export function TicketXIcon({ size = 24, animate, className, ...props }: TicketXIconProps) {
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
      className={`la-ticket-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ticket-x__jolt">
        <g className="la-ticket-x__ticket">
          <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <g className="la-ticket-x__mark">
            <path d="m9.5 14.5 5-5" />
            <path d="m9.5 9.5 5 5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TicketXIcon
