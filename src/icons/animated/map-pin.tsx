import type { SVGProps } from 'react'

export interface MapPinIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*); its dot lags behind in the fall and thumps down on impact.
// The landing throws an impact line out along the ground on each side of the tip.
const css = `
.la-map-pin .la-map-pin__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin .la-map-pin__fx-ping { opacity: 0; }
.la-map-pin:hover .la-map-pin__pin, .la-map-pin.la-on .la-map-pin__pin { animation: la-map-pin-drop 1s both; }
.la-map-pin:hover .la-map-pin__dot, .la-map-pin.la-on .la-map-pin__dot { animation: la-map-pin-lag 1s both; }
.la-map-pin:hover .la-map-pin__fx-ping, .la-map-pin.la-on .la-map-pin__fx-ping { animation: la-map-pin-ping 1s both; }
@keyframes la-map-pin-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-ping {
  0%, 44% { opacity: 0; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44.1% { opacity: 1; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  56% { opacity: 1; stroke-dasharray: .8 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  72% { opacity: 1; stroke-dasharray: .8 2; stroke-dashoffset: -.75; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: .8 2; stroke-dashoffset: -.75; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin .la-map-pin__pin, .la-map-pin .la-map-pin__dot, .la-map-pin .la-map-pin__fx-ping { animation: none !important; } }
`

export function MapPinIcon({ size = 24, animate, className, ...props }: MapPinIconProps) {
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
      className={`la-map-pin${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle className="la-map-pin__dot" cx="12" cy="10" r="3" />
      </g>
      <path className="la-map-pin__fx-ping" pathLength={1} d="M5.8 22 1.4 20" />
      <path className="la-map-pin__fx-ping" pathLength={1} d="m18.2 22 4.4-2" />
    </svg>
  )
}

export default MapPinIcon
