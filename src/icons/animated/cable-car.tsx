import type { SVGProps } from 'react'

export interface CableCarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hauled up the wire: the rope goes slack and the grip slides back down the cable a little, then it is yanked
// uphill; the cabin lags behind on its arm and swings back, then as the grip stops it swings forward and rocks
// to a stop under the wire like a real gondola.
const css = `
.la-cable-car__cabin { transform-box: view-box; transform-origin: 12px 6.5px; }
.la-cable-car:hover .la-cable-car__grip, .la-cable-car.la-on .la-cable-car__grip { animation: la-cable-car-haul 1.2s both; }
.la-cable-car:hover .la-cable-car__cabin, .la-cable-car.la-on .la-cable-car__cabin { animation: la-cable-car-swing 1.2s both; }
@keyframes la-cable-car-haul {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translate(-1.16px, .29px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30% { transform: translate(.78px, -.19px); animation-timing-function: ease-in-out; }
  48%, 100% { transform: none; }
}
@keyframes la-cable-car-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  31% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  47% { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  63% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  78% { transform: rotate(-1.5deg); animation-timing-function: ease-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cable-car .la-cable-car__grip, .la-cable-car .la-cable-car__cabin { animation: none !important; } }
`

export function CableCarIcon({ size = 24, animate, className, ...props }: CableCarIconProps) {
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
      className={`la-cable-car${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 3h.01" />
      <path d="M14 2h.01" />
      <path d="m2 9 20-5" />
      <g className="la-cable-car__grip">
        <g className="la-cable-car__cabin">
          <path d="M12 12V6.5" />
          <rect width="16" height="10" x="4" y="12" rx="3" />
          <path d="M9 12v5" />
          <path d="M15 12v5" />
          <path d="M4 17h16" />
        </g>
      </g>
    </svg>
  )
}

export default CableCarIcon
