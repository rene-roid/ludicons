import { type SVGProps, useId } from 'react'

export interface ShipIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ship ahoy: the hull turns solid with two bright portholes in its bow, the waves run past, and the horn on the mast
// sounds two long blasts, each one pushing the ship down a little in the water.
const css = `
.la-ship { overflow: visible; }
.la-ship .la-ship__fx-swell, .la-ship .la-ship__fx-keel, .la-ship .la-ship__fx-hull, .la-ship .la-ship__fx-near, .la-ship .la-ship__fx-far { opacity: 0; }
.la-ship:hover .la-ship__ship, .la-ship.la-on .la-ship__ship { animation: la-ship-bob 1.3s both; }
.la-ship:hover .la-ship__wave, .la-ship.la-on .la-ship__wave { animation: la-ship-wave 1.3s steps(1, end) both; }
.la-ship:hover .la-ship__fx-swell, .la-ship.la-on .la-ship__fx-swell { animation: la-ship-swell 1.3s both; }
.la-ship:hover .la-ship__sea, .la-ship.la-on .la-ship__sea { animation: la-ship-sea 1.3s both; }
.la-ship:hover .la-ship__fx-keel, .la-ship.la-on .la-ship__fx-keel { animation: la-ship-keel 1.3s steps(1, end) both; }
.la-ship:hover .la-ship__fx-hull, .la-ship.la-on .la-ship__fx-hull { animation: la-ship-hull 1.3s steps(1, end) both; }
.la-ship:hover .la-ship__fx-near, .la-ship.la-on .la-ship__fx-near { animation: la-ship-near 1.3s steps(1, end) both; }
.la-ship:hover .la-ship__fx-far, .la-ship.la-on .la-ship__fx-far { animation: la-ship-far 1.3s steps(1, end) both; }
@keyframes la-ship-wave {
  0% { opacity: 0; }
  97.69% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ship-swell {
  0% { opacity: 1; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  97.69% { opacity: 1; transform: translateX(-10px); stroke-dasharray: 22.0966 60; stroke-dashoffset: -11.0483; animation-timing-function: steps(1, end); }
  97.77% { opacity: 0; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; }
}
@keyframes la-ship-sea {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  97.69% { transform: translate(-10px, 0px); animation-timing-function: steps(1, end); }
  97.77% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ship-bob {
  0% { transform: none; }
  9.23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.92% { transform: translate(0px, 1.4px); }
  32.31% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.08% { transform: none; }
  43.08% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.77% { transform: translate(0px, 1.4px); }
  66.15% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.92% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ship-hull {
  0% { opacity: 0; }
  6.15% { opacity: 1; }
  86.15% { opacity: 0; }
}
@keyframes la-ship-near {
  0% { opacity: 0; }
  13.85% { opacity: 1; }
  33.85% { opacity: 0; }
  47.69% { opacity: 1; }
  67.69% { opacity: 0; }
}
@keyframes la-ship-far {
  0% { opacity: 0; }
  20.77% { opacity: 1; }
  40.77% { opacity: 0; }
  54.62% { opacity: 1; }
  74.62% { opacity: 0; }
}
@keyframes la-ship-keel {
  0% { opacity: 1; }
  97.69% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ship .la-ship__ship, .la-ship .la-ship__wave, .la-ship .la-ship__fx-swell, .la-ship .la-ship__sea, .la-ship .la-ship__fx-keel, .la-ship .la-ship__fx-hull, .la-ship .la-ship__fx-near, .la-ship .la-ship__fx-far { animation: none !important; } }
`

export function ShipIcon({ size = 24, animate, className, ...props }: ShipIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const waterId = `la-ship-water-${uid}`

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
      className={`la-ship${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* everything above the moving water line: the hull shows only there */}
        <mask id={waterId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path className="la-ship__sea" fill="#fff" stroke="none" d="M-8 20 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1V-12H-8Z" />
        </mask>
      </defs>
      <g mask={`url(#${waterId})`}>
        <g className="la-ship__ship">
          <path d="M12 2v2" />
          <path d="M12 9.189V13" />
          <path d="M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
          <path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76" />
          {/* the hull carried on below the water line, seen only when the ship rides up */}
          <path className="la-ship__fx-keel" d="M5.81 20.76l2 2.6M19.38 19l-2.4 4" />
          {/* the hull painted solid, with its two portholes left open */}
          <path className="la-ship__fx-hull" fill="currentColor" stroke="none" fillRule="evenodd" d="M3 13l8.2-3.64a2 2 0 0 1 1.6 0L21 13a11.6 11.6 0 0 1-1.62 6L17 23H7.8L5.8 20.76A11.6 11.6 0 0 1 3 13zM7 14.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0zM14.6 14.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0z" />
          <path className="la-ship__fx-near" d="M7.6 2.6A5 5 0 0 1 8-1.6M16.4 2.6A5 5 0 0 0 16-1.6" />
          <path className="la-ship__fx-far" d="M3.7 2.2A9 9 0 0 1 4.4-4M20.3 2.2A9 9 0 0 0 19.6-4" />
        </g>
      </g>
      <path className="la-ship__wave" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      {/* the same wave, longer: it slides one wavelength while its dash keeps the drawn part between the same two ends */}
      <path className="la-ship__fx-swell" d="M2 20 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default ShipIcon
