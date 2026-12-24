import { useId, type SVGProps } from 'react'

export interface MapPinSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found it. The pin is lifted off the map and set down again, and as it lands it fills with ink from the edge
// inwards: marked. The glass circles round its corner searching until the pin is down, then the ink opens up again
// from the middle, like all map-pin-* icons.
const css = `
.la-map-pin-search .la-map-pin-search__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-search .la-map-pin-search__hole { transform-box: view-box; transform-origin: 12px 10px; }
.la-map-pin-search .la-map-pin-search__fx-ink { opacity: 0; }
.la-map-pin-search:hover .la-map-pin-search__pin, .la-map-pin-search.la-on .la-map-pin-search__pin { animation: la-map-pin-search-pin 1.05s both; }
.la-map-pin-search:hover .la-map-pin-search__hole, .la-map-pin-search.la-on .la-map-pin-search__hole { animation: la-map-pin-search-hole 1.05s both; }
.la-map-pin-search:hover .la-map-pin-search__fx-ink, .la-map-pin-search.la-on .la-map-pin-search__fx-ink { animation: la-map-pin-search-ink 1.05s both; }
.la-map-pin-search:hover .la-map-pin-search__lens, .la-map-pin-search.la-on .la-map-pin-search__lens { animation: la-map-pin-search-lens 1.05s both; }
@keyframes la-map-pin-search-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 25.71% { transform: translateY(-4px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35.24%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-search-hole {
  0%, 33.33% { transform: scale(1.06); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.62%, 68.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { transform: scale(1.06); animation-timing-function: steps(1, end); }
  99.05%, 100% { transform: none; }
}
@keyframes la-map-pin-search-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-map-pin-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12.38% { transform: translate(-1.8px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.76% { transform: translate(-1.8px, -1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.14% { transform: translate(0px, -1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-search .la-map-pin-search__pin, .la-map-pin-search .la-map-pin-search__hole, .la-map-pin-search .la-map-pin-search__fx-ink, .la-map-pin-search .la-map-pin-search__lens { animation: none !important; } }
`

export function MapPinSearchIcon({ size = 24, animate, className, ...props }: MapPinSearchIconProps) {
  const id = `la-map-pin-search-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pin-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="10" r="2.2" fill="#000" stroke="none" />
          <path className="la-map-pin-search__hole" fill="#000" stroke="#000" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
        </mask>
        <mask id={`${id}-beside`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-map-pin-search__lens" cx="18" cy="18" r="5.8" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-map-pin-search__pin">
        <path d="M12.248 21.969a1 1 0 0 1-.849-.17C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0q-.001.63-.112 1.262" />
        <circle cx="12" cy="10" r="3" />
      </g>
      <g mask={`url(#${id}-beside)`}>
        <g className="la-map-pin-search__pin">
        <g mask={`url(#${id}-ink)`}>
          <path className="la-map-pin-search__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
        </g>
      </g>
      </g>
      <g className="la-map-pin-search__lens">
        <path d="m22 22-1.88-1.88" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default MapPinSearchIcon
