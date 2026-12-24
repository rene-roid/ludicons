import { useId, type SVGProps } from 'react'

export interface MapPinHouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Home is here. The pin is lifted off the map and set down again, and as it lands it fills with ink from the edge
// inwards: marked. The house beside it fills up too, all but its white door; then the ink opens up again from the
// middle, like all map-pin-* icons.
const css = `
.la-map-pin-house .la-map-pin-house__pin { transform-box: view-box; transform-origin: 10px 22px; }
.la-map-pin-house .la-map-pin-house__hole { transform-box: view-box; transform-origin: 10px 10px; }
.la-map-pin-house .la-map-pin-house__fx-ink { opacity: 0; }
.la-map-pin-house .la-map-pin-house__room { transform-box: view-box; transform-origin: 18px 19px; }
.la-map-pin-house .la-map-pin-house__fx-night { opacity: 0; }
.la-map-pin-house:hover .la-map-pin-house__pin, .la-map-pin-house.la-on .la-map-pin-house__pin { animation: la-map-pin-house-pin 1.05s both; }
.la-map-pin-house:hover .la-map-pin-house__hole, .la-map-pin-house.la-on .la-map-pin-house__hole { animation: la-map-pin-house-hole 1.05s both; }
.la-map-pin-house:hover .la-map-pin-house__fx-ink, .la-map-pin-house.la-on .la-map-pin-house__fx-ink { animation: la-map-pin-house-ink 1.05s both; }
.la-map-pin-house:hover .la-map-pin-house__room, .la-map-pin-house.la-on .la-map-pin-house__room { animation: la-map-pin-house-room 1.05s both; }
.la-map-pin-house:hover .la-map-pin-house__fx-night, .la-map-pin-house.la-on .la-map-pin-house__fx-night { animation: la-map-pin-house-ink 1.05s both; }
@keyframes la-map-pin-house-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 25.71% { transform: translateY(-4px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35.24%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-house-hole {
  0%, 33.33% { transform: scale(1.06); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.62%, 68.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { transform: scale(1.06); animation-timing-function: steps(1, end); }
  99.05%, 100% { transform: none; }
}
@keyframes la-map-pin-house-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-map-pin-house-room {
  0%, 40.95% { transform: scale(1.1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.29%, 68.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { transform: scale(1.1); animation-timing-function: steps(1, end); }
  99.05%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-house .la-map-pin-house__pin, .la-map-pin-house .la-map-pin-house__hole, .la-map-pin-house .la-map-pin-house__fx-ink, .la-map-pin-house .la-map-pin-house__room, .la-map-pin-house .la-map-pin-house__fx-night { animation: none !important; } }
`

export function MapPinHouseIcon({ size = 24, animate, className, ...props }: MapPinHouseIconProps) {
  const id = `la-map-pin-house-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pin-house${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="10" cy="10" r="2.2" fill="#000" stroke="none" />
          <path className="la-map-pin-house__hole" fill="#000" stroke="#000" d="M18 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C7.539 20.193 2 14.993 2 10a8 8 0 0 1 16 0z" />
        </mask>
        <mask id={`${id}-beside`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="#000" strokeWidth="5" d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        </mask>
        <mask id={`${id}-night`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M18 23v-4" />
          <path className="la-map-pin-house__room" fill="#000" stroke="#000" d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        </mask>
        <mask id={`${id}-day`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-map-pin-house__room" fill="#fff" stroke="#fff" d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        </mask>
      </defs>
      <g className="la-map-pin-house__pin">
        <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2" />
        <circle cx="10" cy="10" r="3" />
      </g>
      <g mask={`url(#${id}-beside)`}>
        <g className="la-map-pin-house__pin">
        <g mask={`url(#${id}-ink)`}>
          <path className="la-map-pin-house__fx-ink" fill="currentColor" d="M18 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C7.539 20.193 2 14.993 2 10a8 8 0 0 1 16 0z" />
        </g>
      </g>
      </g>
      <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
      <g mask={`url(#${id}-day)`}>
        <path d="M18 22v-3" />
      </g>
      <g mask={`url(#${id}-night)`}>
        <path className="la-map-pin-house__fx-night" fill="currentColor" d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
      </g>
    </svg>
  )
}

export default MapPinHouseIcon
