import { useId, type SVGProps } from 'react'

export interface MapPinPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new address. The pin is lifted off the map and set down again, and as it lands it fills with ink from the edge
// inwards: marked. Meanwhile the pen writes a line beside it and goes back over it to its corner, then the ink opens
// up again from the middle, like all map-pin-* icons.
const css = `
.la-map-pin-pen .la-map-pin-pen__pin { transform-box: view-box; transform-origin: 10px 22px; }
.la-map-pin-pen .la-map-pin-pen__hole { transform-box: view-box; transform-origin: 10px 10px; }
.la-map-pin-pen .la-map-pin-pen__fx-ink { opacity: 0; }
.la-map-pin-pen .la-map-pin-pen__pen { transform-box: view-box; transform-origin: 13.1px 21.5px; }
.la-map-pin-pen .la-map-pin-pen__fx-word { opacity: 0; }
.la-map-pin-pen:hover .la-map-pin-pen__pin, .la-map-pin-pen.la-on .la-map-pin-pen__pin { animation: la-map-pin-pen-pin 1.05s both; }
.la-map-pin-pen:hover .la-map-pin-pen__hole, .la-map-pin-pen.la-on .la-map-pin-pen__hole { animation: la-map-pin-pen-hole 1.05s both; }
.la-map-pin-pen:hover .la-map-pin-pen__fx-ink, .la-map-pin-pen.la-on .la-map-pin-pen__fx-ink { animation: la-map-pin-pen-ink 1.05s both; }
.la-map-pin-pen:hover .la-map-pin-pen__pen, .la-map-pin-pen.la-on .la-map-pin-pen__pen { animation: la-map-pin-pen-pen 1.05s both; }
.la-map-pin-pen:hover .la-map-pin-pen__fx-word, .la-map-pin-pen.la-on .la-map-pin-pen__fx-word { animation: la-map-pin-pen-word 1.05s both; }
@keyframes la-map-pin-pen-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.1%, 25.71% { transform: translateY(-4px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35.24%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-pen-hole {
  0%, 33.33% { transform: scale(1.06); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.62%, 68.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { transform: scale(1.06); animation-timing-function: steps(1, end); }
  99.05%, 100% { transform: none; }
}
@keyframes la-map-pin-pen-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-map-pin-pen-pen {
  0%, 5.71% { transform: translateX(0px) rotate(0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95%, 49.52% { transform: translateX(6.3px) rotate(-44deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-map-pin-pen-word {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95%, 49.52% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-pen .la-map-pin-pen__pin, .la-map-pin-pen .la-map-pin-pen__hole, .la-map-pin-pen .la-map-pin-pen__fx-ink, .la-map-pin-pen .la-map-pin-pen__pen, .la-map-pin-pen .la-map-pin-pen__fx-word { animation: none !important; } }
`

export function MapPinPenIcon({ size = 24, animate, className, ...props }: MapPinPenIconProps) {
  const id = `la-map-pin-pen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pin-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="10" cy="10" r="2.2" fill="#000" stroke="none" />
          <path className="la-map-pin-pen__hole" fill="#000" stroke="#000" d="M18 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C7.539 20.193 2 14.993 2 10a8 8 0 0 1 16 0z" />
        </mask>
        <mask id={`${id}-beside`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-map-pin-pen__pen" fill="#000" stroke="#000" strokeWidth="5" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
          <path className="la-map-pin-pen__fx-word" pathLength={1} stroke="#000" strokeWidth="4.6" d="M13.4 21.5h6" />
        </mask>
      </defs>
      <g className="la-map-pin-pen__pin">
        <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468" />
        <circle cx="10" cy="10" r="3" />
      </g>
      <g mask={`url(#${id}-beside)`}>
        <g className="la-map-pin-pen__pin">
        <g mask={`url(#${id}-ink)`}>
          <path className="la-map-pin-pen__fx-ink" fill="currentColor" d="M18 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C7.539 20.193 2 14.993 2 10a8 8 0 0 1 16 0z" />
        </g>
      </g>
      </g>
      <path className="la-map-pin-pen__fx-word" pathLength={1} d="M13.4 21.5h6" />
      <path className="la-map-pin-pen__pen" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default MapPinPenIcon
