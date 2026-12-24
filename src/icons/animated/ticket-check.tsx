import { type SVGProps, useId } from 'react'

export interface TicketCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Valid: ink closes in from the edge until the ticket is solid, the check is ticked on it in one stroke in white and
// held, and the ticket opens up again from the middle (as badge-check).
const css = `
.la-ticket-check .la-ticket-check__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-check .la-ticket-check__fx-ink, .la-ticket-check .la-ticket-check__fx-flick { opacity: 0; }
.la-ticket-check:hover .la-ticket-check__hole, .la-ticket-check.la-on .la-ticket-check__hole { animation: la-ticket-check-hole 1.05s both; }
.la-ticket-check:hover .la-ticket-check__fx-ink, .la-ticket-check.la-on .la-ticket-check__fx-ink { animation: la-ticket-check-ink 1.05s both; }
.la-ticket-check:hover .la-ticket-check__fx-flick, .la-ticket-check.la-on .la-ticket-check__fx-flick { animation: la-ticket-check-flick 1.05s both; }
@keyframes la-ticket-check-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19%, 70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.95%, 100% { transform: none; }
}
@keyframes la-ticket-check-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-ticket-check-flick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.86%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-check .la-ticket-check__hole, .la-ticket-check .la-ticket-check__fx-ink, .la-ticket-check .la-ticket-check__fx-flick { animation: none !important; } }
`

export function TicketCheckIcon({ size = 24, animate, className, ...props }: TicketCheckIconProps) {
  const id = `la-ticket-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-ticket-check__fx-flick" pathLength={1} d="m9 12 2 2 4-4" />
            <path className="la-ticket-check__hole" fill="#000" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-ticket-check__hole" fill="#fff" stroke="#fff" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        </mask>
      </defs>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m9 12 2 2 4-4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-ticket-check__fx-ink" fill="currentColor" stroke="none" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </g>
    </svg>
  )
}

export default TicketCheckIcon
