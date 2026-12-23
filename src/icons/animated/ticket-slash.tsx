import type { SVGProps } from 'react'

export interface TicketSlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped down on the counter: the ticket is lifted at a tilt and slapped down flat; on the landing it is voided
// with one long cut that runs right across it from corner to corner and closes up into the short slash.
const css = `
.la-ticket-slash .la-ticket-slash__ticket { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-slash .la-ticket-slash__fx-cut { opacity: 0; }
.la-ticket-slash:hover .la-ticket-slash__ticket, .la-ticket-slash.la-on .la-ticket-slash__ticket { animation: la-ticket-slash-slap 1s both; }
.la-ticket-slash:hover .la-ticket-slash__mark, .la-ticket-slash.la-on .la-ticket-slash__mark { animation: la-ticket-slash-gone 1s both; }
.la-ticket-slash:hover .la-ticket-slash__fx-cut, .la-ticket-slash.la-on .la-ticket-slash__fx-cut { animation: la-ticket-slash-cut 1s both; }
@keyframes la-ticket-slash-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(-2px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 48% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-ticket-slash-gone {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .65; animation-timing-function: steps(1, end); }
  38% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .65; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-ticket-slash-cut {
  0% { opacity: 0; stroke-dasharray: 7.4px 40px; stroke-dashoffset: -4.95px; animation-timing-function: steps(1, end); }
  38% { opacity: 1; stroke-dasharray: 7.4px 40px; stroke-dashoffset: -4.95px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  46%, 54% { opacity: 1; stroke-dasharray: 16.971px 40px; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { opacity: 1; stroke-dasharray: 7.071px 40px; stroke-dashoffset: -4.95px; animation-timing-function: steps(1, end); }
  71%, 100% { opacity: 0; stroke-dasharray: 7.071px 40px; stroke-dashoffset: -4.95px; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-slash .la-ticket-slash__ticket, .la-ticket-slash .la-ticket-slash__mark, .la-ticket-slash .la-ticket-slash__fx-cut { animation: none !important; } }
`

export function TicketSlashIcon({ size = 24, animate, className, ...props }: TicketSlashIconProps) {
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
      className={`la-ticket-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ticket-slash__ticket">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path className="la-ticket-slash__mark" pathLength={1} d="m9.5 14.5 5-5" />
        <path className="la-ticket-slash__fx-cut" d="M6 18 18 6" />
      </g>
    </svg>
  )
}

export default TicketSlashIcon
