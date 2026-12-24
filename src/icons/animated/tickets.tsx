import { type SVGProps, useId } from 'react'

export interface TicketsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tickets for the show: the back ticket is tucked away and swings up wide from behind the front one, and the star
// of the show jumps out on the front ticket and takes a turn before it goes.
const css = `
.la-tickets .la-tickets__back { transform-box: view-box; transform-origin: 3.173px 8.18px; }
.la-tickets .la-tickets__fx-side { opacity: 0; }
.la-tickets .la-tickets__fx-star { opacity: 0; transform-box: view-box; transform-origin: 14.2px 14.8px; }
.la-tickets:hover .la-tickets__back, .la-tickets.la-on .la-tickets__back { animation: la-tickets-back 1.15s both; }
.la-tickets:hover .la-tickets__fx-side, .la-tickets.la-on .la-tickets__fx-side { animation: la-tickets-show-side 1.15s steps(1, end) both; }
.la-tickets:hover .la-tickets__front, .la-tickets.la-on .la-tickets__front { animation: la-tickets-front 1.15s both; }
.la-tickets:hover .la-tickets__fx-star, .la-tickets.la-on .la-tickets__fx-star { animation: la-tickets-star 1.15s both, la-tickets-show-star 1.15s steps(1, end) both; }
@keyframes la-tickets-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  19.13%, 27.83% { transform: rotate(24.4deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41.74%, 59.13% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.43%, 100% { transform: none; }
}
@keyframes la-tickets-show-side {
  0% { opacity: 0; }
  27.83% { opacity: 1; }
  90.43% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-tickets-front {
  0%, 27.83% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  40.87%, 59.13% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.43%, 100% { transform: none; }
}
@keyframes la-tickets-star {
  0%, 29.57% { transform: rotate(-100deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65%, 66.09% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.22%, 100% { transform: rotate(72deg) scale(.2); }
}
@keyframes la-tickets-show-star {
  0% { opacity: 0; }
  29.57% { opacity: 1; }
  85.22% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tickets .la-tickets__back, .la-tickets .la-tickets__fx-side, .la-tickets .la-tickets__front, .la-tickets .la-tickets__fx-star { animation: none !important; } }
`

export function TicketsIcon({ size = 24, animate, className, ...props }: TicketsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-tickets-above-${uid}`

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
        <clipPath id={aboveId}>
          <path d="M0 0h24v9H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${aboveId})`}>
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
        <path className="la-tickets__fx-star" fill="currentColor" strokeWidth={1} d="M14.2 10.9L15.229 13.384L17.909 13.595L15.864 15.341L16.492 17.955L14.2 16.55L11.908 17.955L12.536 15.341L10.491 13.595L13.171 13.384z" />
      </g>
    </svg>
  )
}

export default TicketsIcon
