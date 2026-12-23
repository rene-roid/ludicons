import { type SVGProps, useId } from 'react'

export interface ShipCargoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loading: a crane cable hoists the cargo off the deck as one solid block and the ship floats up, lighter; then the
// load is set down again and the ship sinks deep under the weight before it floats level.
const css = `
.la-ship-cargo { overflow: visible; }
.la-ship-cargo .la-ship-cargo__fx-swell, .la-ship-cargo .la-ship-cargo__fx-keel, .la-ship-cargo .la-ship-cargo__fx-load, .la-ship-cargo .la-ship-cargo__fx-cable { opacity: 0; }
.la-ship-cargo:hover .la-ship-cargo__ship, .la-ship-cargo.la-on .la-ship-cargo__ship { animation: la-ship-cargo-ship 1.3s both; }
.la-ship-cargo:hover .la-ship-cargo__cargo, .la-ship-cargo.la-on .la-ship-cargo__cargo { animation: la-ship-cargo-cargo 1.3s both; }
.la-ship-cargo:hover .la-ship-cargo__wave, .la-ship-cargo.la-on .la-ship-cargo__wave { animation: la-ship-cargo-wave 1.3s steps(1, end) both; }
.la-ship-cargo:hover .la-ship-cargo__fx-swell, .la-ship-cargo.la-on .la-ship-cargo__fx-swell { animation: la-ship-cargo-swell 1.3s both; }
.la-ship-cargo:hover .la-ship-cargo__sea, .la-ship-cargo.la-on .la-ship-cargo__sea { animation: la-ship-cargo-sea 1.3s both; }
.la-ship-cargo:hover .la-ship-cargo__fx-keel, .la-ship-cargo.la-on .la-ship-cargo__fx-keel { animation: la-ship-cargo-keel 1.3s steps(1, end) both; }
.la-ship-cargo:hover .la-ship-cargo__fx-load, .la-ship-cargo.la-on .la-ship-cargo__fx-load { animation: la-ship-cargo-load 1.3s steps(1, end) both; }
.la-ship-cargo:hover .la-ship-cargo__fx-cable, .la-ship-cargo.la-on .la-ship-cargo__fx-cable { animation: la-ship-cargo-cable 1.3s both; }
@keyframes la-ship-cargo-wave {
  0% { opacity: 0; }
  97.69% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ship-cargo-swell {
  0% { opacity: 1; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  97.69% { opacity: 1; transform: translateX(-10px); stroke-dasharray: 22.0966 60; stroke-dashoffset: -11.0483; animation-timing-function: steps(1, end); }
  97.77% { opacity: 0; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; }
}
@keyframes la-ship-cargo-sea {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  97.69% { transform: translate(-10px, 0px); animation-timing-function: steps(1, end); }
  97.77% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ship-cargo-ship {
  0% { transform: none; }
  15.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.31% { transform: translate(0px, -1.2px); }
  49.23% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.85% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.85% { transform: translate(0px, 3.4px); }
  69.23% { transform: translate(0px, 3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.77% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ship-cargo-cargo {
  0% { transform: none; }
  10.77% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32.31% { transform: translate(0px, -8px); }
  40% { transform: translate(0px, -8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.85% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ship-cargo-load {
  0% { opacity: 0; }
  4.62% { opacity: 1; }
  86.15% { opacity: 0; }
}
@keyframes la-ship-cargo-cable {
  0% { opacity: 0; transform: translate(0px, -8px); }
  1.46% { opacity: 0; transform: translate(0px, -8px); }
  1.54% { opacity: 1; transform: translate(0px, -8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.23% { opacity: 1; transform: none; }
  56.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.15% { opacity: 1; transform: translate(0px, -8px); animation-timing-function: steps(1, end); }
  66.23% { opacity: 0; transform: translate(0px, -8px); }
  100% { opacity: 0; transform: translate(0px, -8px); }
}
@keyframes la-ship-cargo-keel {
  0% { opacity: 1; }
  97.69% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ship-cargo .la-ship-cargo__ship, .la-ship-cargo .la-ship-cargo__cargo, .la-ship-cargo .la-ship-cargo__wave, .la-ship-cargo .la-ship-cargo__fx-swell, .la-ship-cargo .la-ship-cargo__sea, .la-ship-cargo .la-ship-cargo__fx-keel, .la-ship-cargo .la-ship-cargo__fx-load, .la-ship-cargo .la-ship-cargo__fx-cable { animation: none !important; } }
`

export function ShipCargoIcon({ size = 24, animate, className, ...props }: ShipCargoIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const waterId = `la-ship-cargo-water-${uid}`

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
      className={`la-ship-cargo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* everything above the moving water line: the hull shows only there */}
        <mask id={waterId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path className="la-ship-cargo__sea" fill="#fff" stroke="none" d="M-8 20 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1 c.6.500 1.200 1 2.500 1 2.500 0 2.500-2 5-2 1.300 0 1.900.500 2.500 1V-12H-8Z" />
        </mask>
      </defs>
      <g mask={`url(#${waterId})`}>
        <g className="la-ship-cargo__ship">
          <path d="M12 15v-3" />
          <path d="M19.38 19c1.076-1.815 1.636-4.89 1.628-6.008a1 1 0 0 0-1-.992H3.984a1 1 0 0 0-1 .984c-.03 1.86.97 5.621 2.826 7.776" />
          {/* the hull carried on below the water line, seen only when the ship floats up out of it */}
          <path className="la-ship-cargo__fx-keel" d="M5.81 20.76l2 2.6M19.38 19l-2.4 4" />
        </g>
      </g>
      <g className="la-ship-cargo__ship">
          <g className="la-ship-cargo__cargo">
            <path d="M12 2v2" />
            <path d="M16.5 12V9a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1a1 1 0 0 1 1 1v3" />
            <path className="la-ship-cargo__fx-load" fill="currentColor" d="M16.5 12V9a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1a1 1 0 0 1 1 1v3z" />
            <path className="la-ship-cargo__fx-cable" d="M12 3V-7" />
          </g>
      </g>
      <path className="la-ship-cargo__wave" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      {/* the same wave, longer: it slides one wavelength while its dash keeps the drawn part between the same two ends */}
      <path className="la-ship-cargo__fx-swell" d="M2 20 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default ShipCargoIcon
