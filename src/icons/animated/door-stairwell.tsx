import { type SVGProps, useId } from 'react'

export interface DoorStairwellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights on the stairs: it goes dark in the stairwell, then somebody comes in, and step after step lights up from
// the bottom to the top; and there is daylight again.
const css = `
.la-door-stairwell .la-door-stairwell__fx-dark { opacity: 0; }
.la-door-stairwell .la-door-stairwell__fx-step-1 { opacity: 0; }
.la-door-stairwell .la-door-stairwell__fx-step-2 { opacity: 0; }
.la-door-stairwell .la-door-stairwell__fx-step-3 { opacity: 0; }
.la-door-stairwell:hover .la-door-stairwell__fx-dark, .la-door-stairwell.la-on .la-door-stairwell__fx-dark { animation: la-door-stairwell-dark 1.4s both, la-door-stairwell-dark-show 1.4s both; }
.la-door-stairwell:hover .la-door-stairwell__fx-step-1, .la-door-stairwell.la-on .la-door-stairwell__fx-step-1 { animation: la-door-stairwell-step-1-show 1.4s both; }
.la-door-stairwell:hover .la-door-stairwell__fx-step-2, .la-door-stairwell.la-on .la-door-stairwell__fx-step-2 { animation: la-door-stairwell-step-2-show 1.4s both; }
.la-door-stairwell:hover .la-door-stairwell__fx-step-3, .la-door-stairwell.la-on .la-door-stairwell__fx-step-3 { animation: la-door-stairwell-step-3-show 1.4s both; }
@keyframes la-door-stairwell-dark {
  0% { transform: translate(0px, -19px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: none; animation-timing-function: linear; }
  72.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.86%, 100% { transform: translate(0px, -19px); }
}
@keyframes la-door-stairwell-dark-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.36% { opacity: 1; animation-timing-function: steps(1, end); }
  88.21%, 100% { opacity: 0; }
}
@keyframes la-door-stairwell-step-1-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.14% { opacity: 1; animation-timing-function: steps(1, end); }
  88.21%, 100% { opacity: 0; }
}
@keyframes la-door-stairwell-step-2-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.29% { opacity: 1; animation-timing-function: steps(1, end); }
  88.21%, 100% { opacity: 0; }
}
@keyframes la-door-stairwell-step-3-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  51.43% { opacity: 1; animation-timing-function: steps(1, end); }
  88.21%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-door-stairwell .la-door-stairwell__fx-dark, .la-door-stairwell .la-door-stairwell__fx-step-1, .la-door-stairwell .la-door-stairwell__fx-step-2, .la-door-stairwell .la-door-stairwell__fx-step-3 { animation: none !important; } }
`

export function DoorStairwellIcon({ size = 24, animate, className, ...props }: DoorStairwellIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-door-stairwell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-door-stairwell-doorway-${uid}`}>
          <path d="M5.5 21V5A1.5 1.5 0 0 1 7 3.5h10A1.5 1.5 0 0 1 18.5 5v16z" />
        </clipPath>
        <mask id={`la-door-stairwell-lamps-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={1.6}>
            <path d="M12 17v-3a1 1 0 0 1 1-1h6" />
            <path d="M19 17h-9a1 1 0 0 0-1 1v3" />
            <path d="M19 9h-3a1 1 0 0 0-1 1v3" />
          </g>
          <g fill="#000" stroke="none">
            <path className="la-door-stairwell__fx-step-1" d="M9 21v-3a1 1 0 0 1 1-1h9v4z" />
            <path className="la-door-stairwell__fx-step-2" d="M12 17v-3a1 1 0 0 1 1-1h6v4z" />
            <path className="la-door-stairwell__fx-step-3" d="M15 13v-3a1 1 0 0 1 1-1h3v4z" />
          </g>
        </mask>
        <mask id={`la-door-stairwell-day-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-door-stairwell__fx-dark" fill="#000" stroke="none" d="M0 3h24v19H0z" />
        </mask>
      </defs>
      <g mask={`url(#la-door-stairwell-lamps-${uid})`}>
        <g clipPath={`url(#la-door-stairwell-doorway-${uid})`}>
          <path className="la-door-stairwell__fx-dark" fill="currentColor" stroke="none" d="M0 3h24v19H0z" />
        </g>
      </g>
      <g mask={`url(#la-door-stairwell-day-${uid})`}>
        <path d="M12 17v-3a1 1 0 0 1 1-1h6" />
        <path d="M19 17h-9a1 1 0 0 0-1 1v3" />
        <path d="M19 9h-3a1 1 0 0 0-1 1v3" />
      </g>
      <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M22 21H2" />
    </svg>
  )
}

export default DoorStairwellIcon
