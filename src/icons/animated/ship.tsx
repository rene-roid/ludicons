import { type SVGProps, useId } from 'react'

export interface ShipIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Under way: the waves run past below and the ship rides them, sinking into the trough and lifting over the crest
// until the water is calm again.
const css = `
.la-ship .la-ship__fx-keel { opacity: 0; }
.la-ship .la-ship__fx-swell { opacity: 0; }
.la-ship:hover .la-ship__sea, .la-ship.la-on .la-ship__sea { animation: la-ship-sea 1.15s both; }
.la-ship:hover .la-ship__wave, .la-ship.la-on .la-ship__wave { animation: la-ship-wave 1.15s both; }
.la-ship:hover .la-ship__fx-swell, .la-ship.la-on .la-ship__fx-swell { animation: la-ship-fx-swell 1.15s both; }
.la-ship:hover .la-ship__fx-keel, .la-ship.la-on .la-ship__fx-keel { animation: la-ship-fx-keel 1.15s both; }
.la-ship:hover .la-ship__ship, .la-ship.la-on .la-ship__ship { animation: la-ship-ship 1.15s both; }
@keyframes la-ship-sea {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, .1, .4, 1); }
  97.39% { transform: translate(-10px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-ship-wave {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 1; }
}
@keyframes la-ship-fx-swell {
  0% { opacity: 1; transform: none; stroke-dasharray: 22.0966 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, .1, .4, 1); }
  97.39% { opacity: 1; transform: translate(-10px, 0px); stroke-dasharray: 22.0966 60; stroke-dashoffset: -11.0483; animation-timing-function: steps(1, end); }
  97.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-ship-fx-keel {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 0; }
}
@keyframes la-ship-ship {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translate(0px, 1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.22% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.7% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ship .la-ship__sea, .la-ship .la-ship__wave, .la-ship .la-ship__fx-swell, .la-ship .la-ship__fx-keel, .la-ship .la-ship__ship { animation: none !important; } }
`

export function ShipIcon({ size = 24, animate, className, ...props }: ShipIconProps) {
  const id = `la-ship-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-water`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-ship__sea" fill="#fff" stroke="none" d="M-8 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1V-10H-8z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-water)`}>
        <g className="la-ship__ship">
          <path d="M12 2v2" />
          <path d="M12 9.189V13" />
          <path d="M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
          <path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76" />
          <path className="la-ship__fx-keel" d="M5.81 20.76l2 2.6M19.38 19l-2.4 4" />
        </g>
      </g>
      <path className="la-ship__wave" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-ship__fx-swell" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default ShipIcon
