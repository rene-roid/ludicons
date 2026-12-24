import { type SVGProps } from 'react'

export interface CableCarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On its way: the cabin runs down the cable a little, glides up along it past the middle and comes back to its place,
// hanging back on its arm as it sets off.
const css = `
.la-cable-car .la-cable-car__sway { transform-box: view-box; transform-origin: 12px 6.5px; }
.la-cable-car:hover .la-cable-car__car, .la-cable-car.la-on .la-cable-car__car { animation: la-cable-car-car 1.1s both; }
.la-cable-car:hover .la-cable-car__sway, .la-cable-car.la-on .la-cable-car__sway { animation: la-cable-car-sway 1.1s both; }
@keyframes la-cable-car-car {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.55% { transform: translate(-2.4px, .6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.82% { transform: translate(2.2px, -.55px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-cable-car-sway {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.55% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39.09% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.55% { transform: rotate(-2.5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  98.18%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cable-car .la-cable-car__car, .la-cable-car .la-cable-car__sway { animation: none !important; } }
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
      <g className="la-cable-car__car">
        <g className="la-cable-car__sway">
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
