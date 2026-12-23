import type { SVGProps } from 'react'

export interface MapPinHouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). The house next door is knocked up onto its far corner by the landing and drops flat again.
const css = `
.la-map-pin-house .la-map-pin-house__pin { transform-box: view-box; transform-origin: 10px 22px; }
.la-map-pin-house .la-map-pin-house__house { transform-box: view-box; transform-origin: 21px 22px; }
.la-map-pin-house:hover .la-map-pin-house__pin, .la-map-pin-house.la-on .la-map-pin-house__pin { animation: la-map-pin-house-drop 1s both; }
.la-map-pin-house:hover .la-map-pin-house__dot, .la-map-pin-house.la-on .la-map-pin-house__dot { animation: la-map-pin-house-lag 1s both; }
.la-map-pin-house:hover .la-map-pin-house__house, .la-map-pin-house.la-on .la-map-pin-house__house { animation: la-map-pin-house-rock 1s both; }
@keyframes la-map-pin-house-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-4.5deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-house-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-house-rock {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  62% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-house .la-map-pin-house__pin, .la-map-pin-house .la-map-pin-house__dot, .la-map-pin-house .la-map-pin-house__house { animation: none !important; } }
`

export function MapPinHouseIcon({ size = 24, animate, className, ...props }: MapPinHouseIconProps) {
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
      className={`la-map-pin-house${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-house__house">
        <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        <path d="M18 22v-3" />
      </g>
      <g className="la-map-pin-house__pin">
        <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2" />
        <circle className="la-map-pin-house__dot" cx="10" cy="10" r="3" />
      </g>
    </svg>
  )
}

export default MapPinHouseIcon
