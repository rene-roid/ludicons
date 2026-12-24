import { type SVGProps } from 'react'

export interface TicketXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Void: the X is struck large across the ticket, one long stroke and then the other, stands there for a beat, and
// draws back to its size.
const css = `
.la-ticket-x .la-ticket-x__fx-a, .la-ticket-x .la-ticket-x__fx-b, .la-ticket-x .la-ticket-x__fx-big { opacity: 0; }
.la-ticket-x:hover .la-ticket-x__mark, .la-ticket-x.la-on .la-ticket-x__mark { animation: la-ticket-x-mark 1s both; }
.la-ticket-x:hover .la-ticket-x__fx-big, .la-ticket-x.la-on .la-ticket-x__fx-big { animation: la-ticket-x-big 1s both; }
.la-ticket-x:hover .la-ticket-x__fx-a, .la-ticket-x.la-on .la-ticket-x__fx-a { animation: la-ticket-x-a 1s both; }
.la-ticket-x:hover .la-ticket-x__fx-b, .la-ticket-x.la-on .la-ticket-x__fx-b { animation: la-ticket-x-b 1s both; }
@keyframes la-ticket-x-mark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 1; }
}
@keyframes la-ticket-x-big {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; }
}
@keyframes la-ticket-x-a {
  0%, 1% { opacity: 1; stroke-dasharray: 0.357 2.1; stroke-dashoffset: -0.3215; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  19%, 64% { opacity: 1; stroke-dasharray: 0.72 2.1; stroke-dashoffset: -0.14; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { opacity: 1; stroke-dasharray: 0.357 2.1; stroke-dashoffset: -0.3215; }
}
@keyframes la-ticket-x-b {
  0%, 17% { opacity: 1; stroke-dasharray: 0.357 2.1; stroke-dashoffset: -0.3215; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 64% { opacity: 1; stroke-dasharray: 0.72 2.1; stroke-dashoffset: -0.14; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { opacity: 1; stroke-dasharray: 0.357 2.1; stroke-dashoffset: -0.3215; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-x .la-ticket-x__mark, .la-ticket-x .la-ticket-x__fx-big, .la-ticket-x .la-ticket-x__fx-a, .la-ticket-x .la-ticket-x__fx-b { animation: none !important; } }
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
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <g className="la-ticket-x__mark">
        <path d="m9.5 14.5 5-5" />
        <path d="m9.5 9.5 5 5" />
      </g>
      <g className="la-ticket-x__fx-big">
        <path className="la-ticket-x__fx-a" pathLength={1} d="m5 19 14-14" />
        <path className="la-ticket-x__fx-b" pathLength={1} d="m5 5 14 14" />
      </g>
    </svg>
  )
}

export default TicketXIcon
