import type { SVGProps } from 'react'

export interface MapPinMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). While the pin is up
// the minus slides in under it, and the landing pin knocks it straight back out to its place.
const css = `
.la-map-pin-minus .la-map-pin-minus__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-minus:hover .la-map-pin-minus__pin, .la-map-pin-minus.la-on .la-map-pin-minus__pin { animation: la-map-pin-minus-drop 1s both; }
.la-map-pin-minus:hover .la-map-pin-minus__dot, .la-map-pin-minus.la-on .la-map-pin-minus__dot { animation: la-map-pin-minus-lag 1s both; }
.la-map-pin-minus:hover .la-map-pin-minus__minus, .la-map-pin-minus.la-on .la-map-pin-minus__minus { animation: la-map-pin-minus-jab 1s both; }
@keyframes la-map-pin-minus-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-minus-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-minus-jab {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 37% { transform: translate(-7px, 3.6px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  52%, 58% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-minus .la-map-pin-minus__pin, .la-map-pin-minus .la-map-pin-minus__dot, .la-map-pin-minus .la-map-pin-minus__minus { animation: none !important; } }
`

export function MapPinMinusIcon({ size = 24, animate, className, ...props }: MapPinMinusIconProps) {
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
      className={`la-map-pin-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-minus__pin">
        <path d="M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" />
        <circle className="la-map-pin-minus__dot" cx="12" cy="10" r="3" />
      </g>
      <path className="la-map-pin-minus__minus" d="M16 18h6" />
    </svg>
  )
}

export default MapPinMinusIcon
