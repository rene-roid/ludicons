import { useId, type SVGProps } from 'react'

export interface TicketsPlaneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boarding: the pair is fanned like tickets, and as the back one swings up, the plane printed on the front takes off,
// flies out behind the edge of the ticket and comes in to land again from the other side.
const css = `
.la-tickets-plane .la-tickets-plane__fx-side { opacity: 0; }
.la-tickets-plane .la-tickets-plane__back { transform-box: view-box; transform-origin: 3.173px 8.18px; }
.la-tickets-plane:hover .la-tickets-plane__back, .la-tickets-plane.la-on .la-tickets-plane__back { animation: la-tickets-plane-fan 1.15s both; }
.la-tickets-plane:hover .la-tickets-plane__fx-side, .la-tickets-plane.la-on .la-tickets-plane__fx-side { animation: la-tickets-plane-side 1.15s both; }
.la-tickets-plane:hover .la-tickets-plane__front, .la-tickets-plane.la-on .la-tickets-plane__front { animation: la-tickets-plane-front 1.15s both; }
.la-tickets-plane:hover .la-tickets-plane__plane, .la-tickets-plane.la-on .la-tickets-plane__plane { animation: la-tickets-plane-fly 1.15s both; }
@keyframes la-tickets-plane-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-tickets-plane-fan {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  20%, 30% { transform: rotate(24.4deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  44%, 54% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-tickets-plane-front {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 54% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-tickets-plane-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  20%, 28% { transform: translate(-.9px, .6px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  47% { transform: translate(11.5px, -7.6px); animation-timing-function: steps(1, end); }
  49% { transform: translate(-9.8px, 6.5px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tickets-plane .la-tickets-plane__back, .la-tickets-plane .la-tickets-plane__fx-side, .la-tickets-plane .la-tickets-plane__front, .la-tickets-plane .la-tickets-plane__plane { animation: none !important; } }
`

export function TicketsPlaneIcon({ size = 24, animate, className, ...props }: TicketsPlaneIconProps) {
  const id = `la-tickets-plane-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-tickets-plane${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M0 0h24v9H0z" />
        </clipPath>
        <clipPath id={`${id}-in`}>
          <path d="M8.5 9H21v11H8.5z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <g className="la-tickets-plane__back">
          <path d="m3.173 8.18 11-5a2 2 0 0 1 2.647.993L18.56 8" />
          <path className="la-tickets-plane__fx-side" d="M18.56 8l1.8 3.96" />
        </g>
      </g>
      <g className="la-tickets-plane__front">
        <path d="M6 10V8" />
        <path d="M6 14v1" />
        <path d="M6 19v2" />
        <rect x="2" y="8" width="20" height="13" rx="2" />
        <g clipPath={`url(#${id}-in)`}>
          <g className="la-tickets-plane__plane">
            <path d="M10.5 17h1.227a2 2 0 0 0 1.345-.52L18 12" />
            <path d="m12 13.5 3.794.506" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TicketsPlaneIcon
