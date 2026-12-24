import type { SVGProps } from 'react'

export interface MapPinPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). The plus comes apart while the pin is up: its upright flies up with it
// and drops at the same moment, straight onto its other half, and the two are driven down together: one more place.
const css = `
.la-map-pin-plus .la-map-pin-plus__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-plus:hover .la-map-pin-plus__pin, .la-map-pin-plus.la-on .la-map-pin-plus__pin { animation: la-map-pin-plus-drop 1s both; }
.la-map-pin-plus:hover .la-map-pin-plus__dot, .la-map-pin-plus.la-on .la-map-pin-plus__dot { animation: la-map-pin-plus-lag 1s both; }
.la-map-pin-plus:hover .la-map-pin-plus__plus, .la-map-pin-plus.la-on .la-map-pin-plus__plus { animation: la-map-pin-plus-give 1s both; }
.la-map-pin-plus:hover .la-map-pin-plus__bar, .la-map-pin-plus.la-on .la-map-pin-plus__bar { animation: la-map-pin-plus-fall 1s both; }
@keyframes la-map-pin-plus-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-plus-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-give {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-fall {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25% { transform: translateY(-8px); animation-timing-function: ease-in-out; }
  34% { transform: translateY(-8.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-plus .la-map-pin-plus__pin, .la-map-pin-plus .la-map-pin-plus__dot, .la-map-pin-plus .la-map-pin-plus__plus, .la-map-pin-plus .la-map-pin-plus__bar { animation: none !important; } }
`

export function MapPinPlusIcon({ size = 24, animate, className, ...props }: MapPinPlusIconProps) {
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
      className={`la-map-pin-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-plus__pin">
        <path d="M19.914 11.105A7 7 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" />
        <circle className="la-map-pin-plus__dot" cx="12" cy="10" r="3" />
      </g>
      <g className="la-map-pin-plus__plus">
        <path d="M16 18h6" />
        <path className="la-map-pin-plus__bar" d="M19 15v6" />
      </g>
    </svg>
  )
}

export default MapPinPlusIcon
