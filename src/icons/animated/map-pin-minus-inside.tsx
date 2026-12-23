import type { SVGProps } from 'react'

export interface MapPinMinusInsideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). The minus slides to the low side while the pin hangs tilted, jabs across as it sticks, and centres.
const css = `
.la-map-pin-minus-inside .la-map-pin-minus-inside__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__pin, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__pin { animation: la-map-pin-minus-inside-drop 1s both; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__minus, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__minus { animation: la-map-pin-minus-inside-jab 1s both; }
@keyframes la-map-pin-minus-inside-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-minus-inside-jab {
  0%, 4% { transform: none; animation-timing-function: ease-in-out; }
  26%, 42% { transform: translateX(-2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 60% { transform: translateX(2.2px); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-minus-inside .la-map-pin-minus-inside__pin, .la-map-pin-minus-inside .la-map-pin-minus-inside__minus { animation: none !important; } }
`

export function MapPinMinusInsideIcon({ size = 24, animate, className, ...props }: MapPinMinusInsideIconProps) {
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
      className={`la-map-pin-minus-inside${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-minus-inside__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <path className="la-map-pin-minus-inside__minus" d="M9 10h6" />
      </g>
    </svg>
  )
}

export default MapPinMinusInsideIcon
