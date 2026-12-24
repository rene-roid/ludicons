import type { SVGProps } from 'react'

export interface MapPinPlusInsideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). The upright of the plus falls over onto the other bar as the pin is plucked, a
// minus for as long as it hangs there; the landing throws it upright again and the plus is whole.
const css = `
.la-map-pin-plus-inside .la-map-pin-plus-inside__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-plus-inside .la-map-pin-plus-inside__bar { transform-box: view-box; transform-origin: 12px 10px; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__pin, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__pin { animation: la-map-pin-plus-inside-drop 1s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__plus, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__plus { animation: la-map-pin-plus-inside-lag 1s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__bar, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__bar { animation: la-map-pin-plus-inside-fold 1s both; }
@keyframes la-map-pin-plus-inside-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-plus-inside-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-inside-fold {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21% { transform: rotate(-90deg); animation-timing-function: linear; }
  44.5% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-plus-inside .la-map-pin-plus-inside__pin, .la-map-pin-plus-inside .la-map-pin-plus-inside__plus, .la-map-pin-plus-inside .la-map-pin-plus-inside__bar { animation: none !important; } }
`

export function MapPinPlusInsideIcon({ size = 24, animate, className, ...props }: MapPinPlusInsideIconProps) {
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
      className={`la-map-pin-plus-inside${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-plus-inside__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <g className="la-map-pin-plus-inside__plus">
          <path className="la-map-pin-plus-inside__bar" d="M12 7v6" />
          <path d="M9 10h6" />
        </g>
      </g>
    </svg>
  )
}

export default MapPinPlusInsideIcon
