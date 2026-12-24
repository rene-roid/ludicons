import type { SVGProps } from 'react'

export interface AmbulanceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights on: a beacon comes up on the cab, throws its light out twice, the cross on the side swelling with each
// flash, and sinks back into the roof.
const css = `
.la-ambulance .la-ambulance__fx-beacon { transform-box: view-box; transform-origin: 17.4px 7px; transform: scale(0); }
.la-ambulance .la-ambulance__fx-ray { opacity: 0; }
.la-ambulance .la-ambulance__cross { transform-box: view-box; transform-origin: 8px 10px; }
.la-ambulance:hover .la-ambulance__cross, .la-ambulance.la-on .la-ambulance__cross { animation: la-ambulance-cross 1.1s both; }
.la-ambulance:hover .la-ambulance__fx-beacon, .la-ambulance.la-on .la-ambulance__fx-beacon { animation: la-ambulance-beacon 1.1s both; }
.la-ambulance:hover .la-ambulance__fx-ray, .la-ambulance.la-on .la-ambulance__fx-ray { animation: la-ambulance-ray 1.1s both; }
@keyframes la-ambulance-beacon {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  15%, 80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: scale(0); }
}
@keyframes la-ambulance-ray {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24%, 32% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  45% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  58%, 68% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  83%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
}
@keyframes la-ambulance-cross {
  0%, 12% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24%, 30% { transform: scale(1.4); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  58%, 66% { transform: scale(1.4); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  90%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-ambulance .la-ambulance__fx-beacon, .la-ambulance .la-ambulance__fx-ray, .la-ambulance .la-ambulance__cross { animation: none !important; } }
`

export function AmbulanceIcon({ size = 24, animate, className, ...props }: AmbulanceIconProps) {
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
      className={`la-ambulance${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ambulance__cross">
        <path d="M10 10H6" />
        <path d="M8 8v4" />
      </g>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
      <path d="M9 18h6" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
      <path className="la-ambulance__fx-ray" pathLength={1} strokeWidth={1.8} d="M17.55 2.2v-1.2" />
      <path className="la-ambulance__fx-ray" pathLength={1} strokeWidth={1.8} d="M20.2 3.9l1.8-1.8" />
      <path className="la-ambulance__fx-ray" pathLength={1} strokeWidth={1.8} d="M21 7h2" />
      <path className="la-ambulance__fx-beacon" fill="currentColor" strokeWidth={1} d="M16.2 6.9V5.7a1.35 1.35 0 0 1 2.7 0v1.2z" />
    </svg>
  )
}

export default AmbulanceIcon
