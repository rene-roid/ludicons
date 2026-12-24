import { type SVGProps, useId } from 'react'

export interface ShipCargoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded up: the cargo stacks up solid on the deck and the ship settles deeper into the running waves under the
// weight; then it is unloaded from the top and the ship floats up level again.
const css = `
.la-ship-cargo .la-ship-cargo__fx-keel { opacity: 0; }
.la-ship-cargo .la-ship-cargo__fx-load { opacity: 0; }
.la-ship-cargo .la-ship-cargo__fx-swell { opacity: 0; }
.la-ship-cargo:hover .la-ship-cargo__sea, .la-ship-cargo.la-on .la-ship-cargo__sea { animation: la-ship-cargo-sea 1.15s both; }
.la-ship-cargo:hover .la-ship-cargo__wave, .la-ship-cargo.la-on .la-ship-cargo__wave { animation: la-ship-cargo-wave 1.15s both; }
.la-ship-cargo:hover .la-ship-cargo__fx-swell, .la-ship-cargo.la-on .la-ship-cargo__fx-swell { animation: la-ship-cargo-fx-swell 1.15s both; }
.la-ship-cargo:hover .la-ship-cargo__fx-keel, .la-ship-cargo.la-on .la-ship-cargo__fx-keel { animation: la-ship-cargo-fx-keel 1.15s both; }
.la-ship-cargo:hover .la-ship-cargo__ship, .la-ship-cargo.la-on .la-ship-cargo__ship { animation: la-ship-cargo-ship 1.15s both; }
.la-ship-cargo:hover .la-ship-cargo__fx-load, .la-ship-cargo.la-on .la-ship-cargo__fx-load { animation: la-ship-cargo-fx-load 1.15s both; }
.la-ship-cargo:hover .la-ship-cargo__level, .la-ship-cargo.la-on .la-ship-cargo__level { animation: la-ship-cargo-level 1.15s both; }
@keyframes la-ship-cargo-sea {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, .1, .4, 1); }
  97.39% { transform: translate(-10px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-ship-cargo-wave {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 1; }
}
@keyframes la-ship-cargo-fx-swell {
  0% { opacity: 1; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, .1, .4, 1); }
  97.39% { opacity: 1; transform: translate(-10px, 0px); stroke-dasharray: 22.0966 60; stroke-dashoffset: -11.0483; animation-timing-function: steps(1, end); }
  97.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-ship-cargo-fx-keel {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 0; }
}
@keyframes la-ship-cargo-ship {
  0%, 8.7% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.39%, 52.17% { transform: translate(0px, 2.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.17%, 100% { transform: none; }
}
@keyframes la-ship-cargo-fx-load {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; animation-timing-function: steps(1, end); }
  87.83%, 100% { opacity: 0; }
}
@keyframes la-ship-cargo-level {
  0%, 3.48% { transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.04%, 55.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96% { transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ship-cargo .la-ship-cargo__sea, .la-ship-cargo .la-ship-cargo__wave, .la-ship-cargo .la-ship-cargo__fx-swell, .la-ship-cargo .la-ship-cargo__fx-keel, .la-ship-cargo .la-ship-cargo__ship, .la-ship-cargo .la-ship-cargo__fx-load, .la-ship-cargo .la-ship-cargo__level { animation: none !important; } }
`

export function ShipCargoIcon({ size = 24, animate, className, ...props }: ShipCargoIconProps) {
  const id = `la-ship-cargo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-water`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-ship-cargo__sea" fill="#fff" stroke="none" d="M-8 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1V-10H-8z" />
        </mask>
        <clipPath id={`${id}-level`}>
          <rect className="la-ship-cargo__level" y="3.5" width="24" height="9" />
        </clipPath>
      </defs>
      <g mask={`url(#${id}-water)`}>
        <g className="la-ship-cargo__ship">
          <path d="M12 15v-3" />
          <path d="M12 2v2" />
          <path d="M16.5 12V9a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1a1 1 0 0 1 1 1v3" />
          <path d="M19.38 19c1.076-1.815 1.636-4.89 1.628-6.008a1 1 0 0 0-1-.992H3.984a1 1 0 0 0-1 .984c-.03 1.86.97 5.621 2.826 7.776" />
          <path className="la-ship-cargo__fx-keel" d="M5.81 20.76l2 2.6M19.38 19l-2.4 4" />
          <g clipPath={`url(#${id}-level)`}>
            <path className="la-ship-cargo__fx-load" fill="currentColor" stroke="none" d="M16.5 12V9a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1a1 1 0 0 1 1 1v3z" />
          </g>
        </g>
      </g>
      <path className="la-ship-cargo__wave" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-ship-cargo__fx-swell" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default ShipCargoIcon
