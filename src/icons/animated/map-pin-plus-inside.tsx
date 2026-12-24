import { useId, type SVGProps } from 'react'

export interface MapPinPlusInsideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added to the map. The pin is lifted off the map and set down again, and as it lands it fills with ink from the edge
// inwards: marked. The plus makes a crisp quarter turn as it is added, then the ink opens up again from the middle,
// like all map-pin-* icons.
const css = `
.la-map-pin-plus-inside .la-map-pin-plus-inside__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-plus-inside .la-map-pin-plus-inside__hole { transform-box: view-box; transform-origin: 12px 10px; }
.la-map-pin-plus-inside .la-map-pin-plus-inside__fx-ink { opacity: 0; }
.la-map-pin-plus-inside .la-map-pin-plus-inside__plus { transform-box: view-box; transform-origin: 12px 10px; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__pin, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__pin { animation: la-map-pin-plus-inside-pin 1.05s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__hole, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__hole { animation: la-map-pin-plus-inside-hole 1.05s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__fx-ink, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__fx-ink { animation: la-map-pin-plus-inside-ink 1.05s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__plus, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__plus { animation: la-map-pin-plus-inside-plus 1.05s both; }
@keyframes la-map-pin-plus-inside-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 25.71% { transform: translateY(-4px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35.24%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-plus-inside-hole {
  0%, 33.33% { transform: scale(1.06); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.62%, 68.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { transform: scale(1.06); animation-timing-function: steps(1, end); }
  99.05%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-inside-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-map-pin-plus-inside-plus {
  0%, 28.57% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.14% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  60.95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-plus-inside .la-map-pin-plus-inside__pin, .la-map-pin-plus-inside .la-map-pin-plus-inside__hole, .la-map-pin-plus-inside .la-map-pin-plus-inside__fx-ink, .la-map-pin-plus-inside .la-map-pin-plus-inside__plus { animation: none !important; } }
`

export function MapPinPlusInsideIcon({ size = 24, animate, className, ...props }: MapPinPlusInsideIconProps) {
  const id = `la-map-pin-plus-inside-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pin-plus-inside${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-map-pin-plus-inside__plus">
              <path d="M12 7v6" />
              <path d="M9 10h6" />
            </g>
            <path className="la-map-pin-plus-inside__hole" fill="#000" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-map-pin-plus-inside__hole" fill="#fff" stroke="#fff" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
        </mask>
      </defs>
      <g className="la-map-pin-plus-inside__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <g mask={`url(#${id}-bare)`}>
          <g className="la-map-pin-plus-inside__plus">
            <path d="M12 7v6" />
            <path d="M9 10h6" />
          </g>
        </g>
        <g mask={`url(#${id}-ink)`}>
          <path className="la-map-pin-plus-inside__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
        </g>
      </g>
    </svg>
  )
}

export default MapPinPlusInsideIcon
