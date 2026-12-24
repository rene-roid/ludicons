import { useId, type SVGProps } from 'react'

export interface MapPinOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck off the map: the slash draws back and its cuts heal, the pin is lifted, set down and fills with ink like the
// rest of map-pin-*; then the slash is struck through it and the ink opens up again on both sides.
const css = `
.la-map-pin-off .la-map-pin-off__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-off .la-map-pin-off__hole { transform-box: view-box; transform-origin: 12px 10px; }
.la-map-pin-off .la-map-pin-off__fx-ink, .la-map-pin-off .la-map-pin-off__fx-tl, .la-map-pin-off .la-map-pin-off__fx-br { opacity: 0; }
.la-map-pin-off:hover .la-map-pin-off__slash, .la-map-pin-off.la-on .la-map-pin-off__slash { animation: la-map-pin-off-slash 1.15s both; }
.la-map-pin-off:hover .la-map-pin-off__pin, .la-map-pin-off.la-on .la-map-pin-off__pin { animation: la-map-pin-off-pin 1.15s both; }
.la-map-pin-off:hover .la-map-pin-off__hole, .la-map-pin-off.la-on .la-map-pin-off__hole { animation: la-map-pin-off-hole 1.15s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-ink, .la-map-pin-off.la-on .la-map-pin-off__fx-ink { animation: la-map-pin-off-ink 1.15s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-br, .la-map-pin-off.la-on .la-map-pin-off__fx-br { animation: la-map-pin-off-br 1.15s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-tl, .la-map-pin-off.la-on .la-map-pin-off__fx-tl { animation: la-map-pin-off-tl 1.15s both; }
@keyframes la-map-pin-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  14.87% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  56.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-map-pin-off-pin {
  0%, 9.57% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.22%, 29.57% { transform: translateY(-4px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  37.39%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-off-hole {
  0%, 35.65% { transform: scale(1.06); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.7%, 69.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52% { transform: scale(1.06); animation-timing-function: steps(1, end); }
  98.26%, 100% { transform: none; }
}
@keyframes la-map-pin-off-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.65% { opacity: 1; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; }
}
@keyframes la-map-pin-off-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.35% { opacity: 1; animation-timing-function: steps(1, end); }
  64.35%, 100% { opacity: 0; }
}
@keyframes la-map-pin-off-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-off .la-map-pin-off__slash, .la-map-pin-off .la-map-pin-off__pin, .la-map-pin-off .la-map-pin-off__hole, .la-map-pin-off .la-map-pin-off__fx-ink, .la-map-pin-off .la-map-pin-off__fx-br, .la-map-pin-off .la-map-pin-off__fx-tl { animation: none !important; } }
`

export function MapPinOffIcon({ size = 24, animate, className, ...props }: MapPinOffIconProps) {
  const id = `la-map-pin-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pin-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="10" r="2.2" fill="#000" stroke="none" />
          <path className="la-map-pin-off__hole" fill="#000" stroke="#000" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
        </mask>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-map-pin-off__slash" pathLength={1} stroke="#000" strokeWidth="5.2" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-map-pin-off__pin">
        <path d="M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568" />
        <path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533" />
        <path d="M12.75 7.09a3 3 0 0 1 2.16 2.16" />
        <path d="M9.13 9.13a3 3 0 0 0 3.74 3.74" />
        <path className="la-map-pin-off__fx-tl" d="M9.13 9.13A3 3 0 0 1 12.75 7.09M5.432 5.432A8 8 0 0 1 8.475 2.818" />
        <path className="la-map-pin-off__fx-br" d="M14.91 9.25A3 3 0 0 1 12.87 12.87M19.19 13.533C18.652 14.779 17.894 15.98 17.072 17.072" />
      </g>
      <g mask={`url(#${id}-cut)`}>
        <g className="la-map-pin-off__pin">
          <g mask={`url(#${id}-ink)`}>
            <path className="la-map-pin-off__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
          </g>
        </g>
      </g>
      <path className="la-map-pin-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default MapPinOffIcon
