import { useId, type SVGProps } from 'react'

export interface MapPinnedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pinned down. The pin is lifted off the map and set down again on its spot, and as it lands it fills with ink from
// the edge inwards; it holds a moment, solid round its white middle, then the ink opens up again from the middle,
// like all map-pin-* icons.
const css = `
.la-map-pinned .la-map-pinned__pin { transform-box: view-box; transform-origin: 12px 17px; }
.la-map-pinned .la-map-pinned__hole { transform-box: view-box; transform-origin: 12px 8px; }
.la-map-pinned .la-map-pinned__fx-ink { opacity: 0; }
.la-map-pinned:hover .la-map-pinned__pin, .la-map-pinned.la-on .la-map-pinned__pin { animation: la-map-pinned-pin 1.05s both; }
.la-map-pinned:hover .la-map-pinned__hole, .la-map-pinned.la-on .la-map-pinned__hole { animation: la-map-pinned-hole 1.05s both; }
.la-map-pinned:hover .la-map-pinned__fx-ink, .la-map-pinned.la-on .la-map-pinned__fx-ink { animation: la-map-pinned-ink 1.05s both; }
.la-map-pinned:hover .la-map-pinned__ring, .la-map-pinned.la-on .la-map-pinned__ring { animation: la-map-pinned-ring 1.05s both; }
@keyframes la-map-pinned-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 25.71% { transform: translateY(-2.9px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35.24%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pinned-hole {
  0%, 33.33% { transform: scale(1.06); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.62%, 68.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { transform: scale(1.06); animation-timing-function: steps(1, end); }
  99.05%, 100% { transform: none; }
}
@keyframes la-map-pinned-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-map-pinned-ring {
  0%, 33.33% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.62%, 68.57% { stroke-width: 1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pinned .la-map-pinned__pin, .la-map-pinned .la-map-pinned__hole, .la-map-pinned .la-map-pinned__fx-ink, .la-map-pinned .la-map-pinned__ring { animation: none !important; } }
`

export function MapPinnedIcon({ size = 24, animate, className, ...props }: MapPinnedIconProps) {
  const id = `la-map-pinned-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pinned${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="8" r="1.8" fill="#000" stroke="none" />
          <path className="la-map-pinned__hole" fill="#000" stroke="#000" d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0z" />
        </mask>
      </defs>
      <g className="la-map-pinned__pin">
        <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />
        <circle className="la-map-pinned__ring" cx="12" cy="8" r="2" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-map-pinned__fx-ink" fill="currentColor" d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0z" />
        </g>
      </g>
      <path d="M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197" />
    </svg>
  )
}

export default MapPinnedIcon
