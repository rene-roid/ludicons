import { useId, type SVGProps } from 'react'

export interface MapPinCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Been there. The pin is lifted off the map and set down again, and as it lands it fills with ink from the edge
// inwards: marked. The tick is flicked out beside it, then the ink opens up again from the middle, like all map-pin-*
// icons.
const css = `
.la-map-pin-check .la-map-pin-check__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-check .la-map-pin-check__hole { transform-box: view-box; transform-origin: 12px 10px; }
.la-map-pin-check .la-map-pin-check__fx-ink { opacity: 0; }
.la-map-pin-check:hover .la-map-pin-check__pin, .la-map-pin-check.la-on .la-map-pin-check__pin { animation: la-map-pin-check-pin 1.05s both; }
.la-map-pin-check:hover .la-map-pin-check__hole, .la-map-pin-check.la-on .la-map-pin-check__hole { animation: la-map-pin-check-hole 1.05s both; }
.la-map-pin-check:hover .la-map-pin-check__fx-ink, .la-map-pin-check.la-on .la-map-pin-check__fx-ink { animation: la-map-pin-check-ink 1.05s both; }
.la-map-pin-check:hover .la-map-pin-check__tick, .la-map-pin-check.la-on .la-map-pin-check__tick { animation: la-map-pin-check-tick 1.05s both; }
@keyframes la-map-pin-check-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 25.71% { transform: translateY(-4px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35.24%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-check-hole {
  0%, 33.33% { transform: scale(1.06); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.62%, 68.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { transform: scale(1.06); animation-timing-function: steps(1, end); }
  99.05%, 100% { transform: none; }
}
@keyframes la-map-pin-check-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-map-pin-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 40.95% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .55; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.19%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-check .la-map-pin-check__pin, .la-map-pin-check .la-map-pin-check__hole, .la-map-pin-check .la-map-pin-check__fx-ink, .la-map-pin-check .la-map-pin-check__tick { animation: none !important; } }
`

export function MapPinCheckIcon({ size = 24, animate, className, ...props }: MapPinCheckIconProps) {
  const id = `la-map-pin-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pin-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="10" r="2.2" fill="#000" stroke="none" />
          <path className="la-map-pin-check__hole" fill="#000" stroke="#000" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
        </mask>
        <mask id={`${id}-beside`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="5.4" d="m16 18 2 2 4-4" />
        </mask>
      </defs>
      <g className="la-map-pin-check__pin">
        <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .813-.728" />
        <circle cx="12" cy="10" r="3" />
      </g>
      <g mask={`url(#${id}-beside)`}>
        <g className="la-map-pin-check__pin">
        <g mask={`url(#${id}-ink)`}>
          <path className="la-map-pin-check__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
        </g>
      </g>
      </g>
      <path className="la-map-pin-check__tick" pathLength={1} d="m16 18 2 2 4-4" />
    </svg>
  )
}

export default MapPinCheckIcon
