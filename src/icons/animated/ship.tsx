import { useId, type SVGProps } from 'react'

export interface ShipIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Under way in a swell: the waves run past and the ship rolls with them, over to one side as the first crest
// lifts it, right over to the other as the next one comes, and back to an even keel.
const css = `
.la-ship__roll { transform-box: view-box; transform-origin: 12px 18px; }
.la-ship__fx-swell, .la-ship__fx-keel { opacity: 0; }
.la-ship:hover .la-ship__roll, .la-ship.la-on .la-ship__roll { animation: la-ship-roll 1.3s both; }
.la-ship:hover .la-ship__wave, .la-ship.la-on .la-ship__wave { animation: la-ship-wave 1.3s steps(1, end) both; }
.la-ship:hover .la-ship__fx-swell, .la-ship.la-on .la-ship__fx-swell { animation: la-ship-swell 1.3s cubic-bezier(.35, .1, .5, 1) both; }
.la-ship:hover .la-ship__sea, .la-ship.la-on .la-ship__sea { animation: la-ship-sea 1.3s cubic-bezier(.35, .1, .5, 1) both; }
.la-ship:hover .la-ship__fx-keel, .la-ship.la-on .la-ship__fx-keel { animation: la-ship-keel 1.3s steps(1, end) both; }
@keyframes la-ship-roll {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateY(.6px) rotate(11deg); animation-timing-function: ease-in-out; }
  56% { transform: translateY(.6px) rotate(-13deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-ship-wave {
  0%, 99% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-ship-swell {
  0% { opacity: 1; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; }
  100% { opacity: 1; transform: translateX(-10px); stroke-dasharray: 22.0966 60; stroke-dashoffset: -11.0483; }
}
@keyframes la-ship-sea {
  0% { transform: none; }
  99.9% { transform: translateX(-10px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-ship-keel {
  0%, 99% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ship .la-ship__roll, .la-ship .la-ship__wave, .la-ship .la-ship__fx-swell, .la-ship .la-ship__sea, .la-ship .la-ship__fx-keel { animation: none !important; } }
`

export function ShipIcon({ size = 24, animate, className, ...props }: ShipIconProps) {
  const maskId = `la-ship-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path className="la-ship__sea" fill="#fff" stroke="none" d="M-8 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1V-12H-8Z" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-ship__roll">
          <path d="M12 2v2" />
          <path d="M12 9.189V13" />
          <path d="M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
          <path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76" />
          {/* the hull carried on below the water line, seen only when the ship rolls up out of it */}
          <path className="la-ship__fx-keel" d="M5.81 20.76l2 2.6M19.38 19l-2.4 4" />
        </g>
      </g>
      <path className="la-ship__wave" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      {/* the same wave, longer: it slides one wavelength while its dash keeps the drawn part between the same two ends */}
      <path className="la-ship__fx-swell" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default ShipIcon
