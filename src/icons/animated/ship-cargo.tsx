import { useId, type SVGProps } from 'react'

export interface ShipCargoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fully loaded in a swell: the waves run past and the heavy ship plunges deep into the trough, bow going under,
// then the next crest heaves it back up, leaning, and it settles level on its marks.
const css = `
.la-ship-cargo__roll { transform-box: view-box; transform-origin: 12px 18px; }
.la-ship-cargo__fx-swell, .la-ship-cargo__fx-keel { opacity: 0; }
.la-ship-cargo:hover .la-ship-cargo__roll, .la-ship-cargo.la-on .la-ship-cargo__roll { animation: la-ship-cargo-roll 1.3s both; }
.la-ship-cargo:hover .la-ship-cargo__wave, .la-ship-cargo.la-on .la-ship-cargo__wave { animation: la-ship-cargo-wave 1.3s steps(1, end) both; }
.la-ship-cargo:hover .la-ship-cargo__fx-swell, .la-ship-cargo.la-on .la-ship-cargo__fx-swell { animation: la-ship-cargo-swell 1.3s cubic-bezier(.35, .1, .5, 1) both; }
.la-ship-cargo:hover .la-ship-cargo__sea, .la-ship-cargo.la-on .la-ship-cargo__sea { animation: la-ship-cargo-sea 1.3s cubic-bezier(.35, .1, .5, 1) both; }
.la-ship-cargo:hover .la-ship-cargo__fx-keel, .la-ship-cargo.la-on .la-ship-cargo__fx-keel { animation: la-ship-cargo-keel 1.3s steps(1, end) both; }
@keyframes la-ship-cargo-roll {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translateY(-.8px) rotate(3deg); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  40% { transform: translateY(3.8px) rotate(-3deg); animation-timing-function: ease-in-out; }
  50% { transform: translateY(3.6px) rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  78% { transform: translateY(-.6px) rotate(-4deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-ship-cargo-wave {
  0%, 99% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-ship-cargo-swell {
  0% { opacity: 1; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; }
  100% { opacity: 1; transform: translateX(-10px); stroke-dasharray: 22.0966 60; stroke-dashoffset: -11.0483; }
}
@keyframes la-ship-cargo-sea {
  0% { transform: none; }
  99.9% { transform: translateX(-10px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-ship-cargo-keel {
  0%, 99% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ship-cargo .la-ship-cargo__roll, .la-ship-cargo .la-ship-cargo__wave, .la-ship-cargo .la-ship-cargo__fx-swell, .la-ship-cargo .la-ship-cargo__sea, .la-ship-cargo .la-ship-cargo__fx-keel { animation: none !important; } }
`

export function ShipCargoIcon({ size = 24, animate, className, ...props }: ShipCargoIconProps) {
  const maskId = `la-ship-cargo-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path className="la-ship-cargo__sea" fill="#fff" stroke="none" d="M-8 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1V-12H-8Z" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-ship-cargo__roll">
          <path d="M12 15v-3" />
          <path d="M12 2v2" />
          <path d="M16.5 12V9a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1a1 1 0 0 1 1 1v3" />
          <path d="M19.38 19c1.076-1.815 1.636-4.89 1.628-6.008a1 1 0 0 0-1-.992H3.984a1 1 0 0 0-1 .984c-.03 1.86.97 5.621 2.826 7.776" />
          {/* the hull carried on below the water line, seen only when the ship rolls up out of it */}
          <path className="la-ship-cargo__fx-keel" d="M5.81 20.76l2 2.6M19.38 19l-2.4 4" />
        </g>
      </g>
      <path className="la-ship-cargo__wave" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      {/* the same wave, longer: it slides one wavelength while its dash keeps the drawn part between the same two ends */}
      <path className="la-ship-cargo__fx-swell" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default ShipCargoIcon
