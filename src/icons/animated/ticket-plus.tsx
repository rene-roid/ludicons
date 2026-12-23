import type { SVGProps } from 'react'

export interface TicketPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slapped down on the counter: the ticket is lifted at a tilt and slapped down flat; on the way up the upright of
// the plus folds down onto the bar, leaving a minus, and the landing snaps it back up: one more added.
const css = `
.la-ticket-plus .la-ticket-plus__ticket { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-plus .la-ticket-plus__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-plus:hover .la-ticket-plus__ticket, .la-ticket-plus.la-on .la-ticket-plus__ticket { animation: la-ticket-plus-slap 1s both; }
.la-ticket-plus:hover .la-ticket-plus__bar, .la-ticket-plus.la-on .la-ticket-plus__bar { animation: la-ticket-plus-fold 1s both; }
@keyframes la-ticket-plus-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 30% { transform: translateY(-2px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 48% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-ticket-plus-fold {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 37% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-plus .la-ticket-plus__ticket, .la-ticket-plus .la-ticket-plus__bar { animation: none !important; } }
`

export function TicketPlusIcon({ size = 24, animate, className, ...props }: TicketPlusIconProps) {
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
      <g className="la-ticket-plus__ticket">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M9 12h6" />
        <path className="la-ticket-plus__bar" d="M12 9v6" />
      </g>
    </svg>
  )
}

export default TicketPlusIcon
