import { useId, type SVGProps } from 'react'

export interface TicketsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pair fanned in the hand: the back ticket folds down out of sight behind the front one, so there seems to be
// only one, then swings up wide from behind it on its corner while the front one drops clear.
const css = `
.la-tickets .la-tickets__fx-side { opacity: 0; }
.la-tickets .la-tickets__back { transform-box: view-box; transform-origin: 3.173px 8.18px; }
.la-tickets:hover .la-tickets__back, .la-tickets.la-on .la-tickets__back { animation: la-tickets-fan 1s both; }
.la-tickets:hover .la-tickets__fx-side, .la-tickets.la-on .la-tickets__fx-side { animation: la-tickets-side 1s both; }
.la-tickets:hover .la-tickets__front, .la-tickets.la-on .la-tickets__front { animation: la-tickets-front 1s both; }
@keyframes la-tickets-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-tickets-fan {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  20%, 30% { transform: rotate(24.4deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44%, 54% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-tickets-front {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 54% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tickets .la-tickets__back, .la-tickets .la-tickets__fx-side, .la-tickets .la-tickets__front { animation: none !important; } }
`

export function TicketsIcon({ size = 24, animate, className, ...props }: TicketsIconProps) {
  const id = `la-tickets-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-tickets${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M0 0h24v9H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <g className="la-tickets__back">
          <path d="m3.173 8.18 11-5a2 2 0 0 1 2.647.993L18.56 8" />
          <path className="la-tickets__fx-side" d="M18.56 8l1.8 3.96" />
        </g>
      </g>
      <g className="la-tickets__front">
        <path d="M6 10V8" />
        <path d="M6 14v1" />
        <path d="M6 19v2" />
        <rect x="2" y="8" width="20" height="13" rx="2" />
      </g>
    </svg>
  )
}

export default TicketsIcon
