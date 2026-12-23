import { useId, type SVGProps } from 'react'

export interface AmbulanceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights and siren: a beacon pops up on the cab roof, and the two take turns flashing, the side of the van lit up
// solid with its cross cut out, then the beacon throwing rays, over and over.
const css = `
.la-ambulance .la-ambulance__fx-panel { opacity: 0; }
.la-ambulance .la-ambulance__fx-beacon { opacity: 0; transform-box: view-box; transform-origin: 17.4px 7px; }
.la-ambulance .la-ambulance__fx-rays { opacity: 0; }
.la-ambulance:hover .la-ambulance__cross, .la-ambulance.la-on .la-ambulance__cross { animation: la-ambulance-cross 1.2s steps(1, end) both; }
.la-ambulance:hover .la-ambulance__fx-panel, .la-ambulance.la-on .la-ambulance__fx-panel { animation: la-ambulance-panel 1.2s steps(1, end) both; }
.la-ambulance:hover .la-ambulance__fx-beacon, .la-ambulance.la-on .la-ambulance__fx-beacon { animation: la-ambulance-beacon 1.2s both; }
.la-ambulance:hover .la-ambulance__fx-rays, .la-ambulance.la-on .la-ambulance__fx-rays { animation: la-ambulance-rays 1.2s steps(1, end) both; }
@keyframes la-ambulance-cross {
  0% { opacity: 1; }
  10% { opacity: 0; }
  23% { opacity: 1; }
  38% { opacity: 0; }
  51% { opacity: 1; }
  66% { opacity: 0; }
  79% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ambulance-panel {
  0% { opacity: 0; }
  10% { opacity: 1; }
  23% { opacity: 0; }
  38% { opacity: 1; }
  51% { opacity: 0; }
  66% { opacity: 1; }
  79% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ambulance-beacon {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  97% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-ambulance-rays {
  0% { opacity: 0; }
  23% { opacity: 1; }
  38% { opacity: 0; }
  51% { opacity: 1; }
  66% { opacity: 0; }
  79% { opacity: 1; }
  92% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ambulance .la-ambulance__cross, .la-ambulance .la-ambulance__fx-panel, .la-ambulance .la-ambulance__fx-beacon, .la-ambulance .la-ambulance__fx-rays { animation: none !important; } }
`

export function AmbulanceIcon({ size = 24, animate, className, ...props }: AmbulanceIconProps) {
  const uid = `la-ambulance-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${uid}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M10 10H6M8 8v4" />
          <circle cx="7" cy="18" r="4.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-ambulance__fx-panel" mask={`url(#${uid}-m)`} fill="currentColor" stroke="none" d="M2 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12H2z" />
      <g className="la-ambulance__cross">
        <path d="M10 10H6" />
        <path d="M8 8v4" />
      </g>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
      <path d="M9 18h6" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
      <path className="la-ambulance__fx-beacon" fill="currentColor" strokeWidth={1} d="M16.2 6.9V5.7a1.35 1.35 0 0 1 2.7 0v1.2z" />
      <path className="la-ambulance__fx-rays" strokeWidth={1.8} d="M17.55 2.2v-.6M20.4 3.7l1.5-1.5M21.2 7h1.6M14.9 2.5l-.8-1" />
    </svg>
  )
}

export default AmbulanceIcon
