import type { SVGProps } from 'react'

export interface MapPinCheckInsideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). The check inside draws its long stroke back while the pin is up and flicks it out as the pin lands.
const css = `
.la-map-pin-check-inside .la-map-pin-check-inside__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-check-inside:hover .la-map-pin-check-inside__pin, .la-map-pin-check-inside.la-on .la-map-pin-check-inside__pin { animation: la-map-pin-check-inside-drop 1s both; }
.la-map-pin-check-inside:hover .la-map-pin-check-inside__check, .la-map-pin-check-inside.la-on .la-map-pin-check-inside__check { animation: la-map-pin-check-inside-flick 1s both; }
@keyframes la-map-pin-check-inside-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-check-inside-flick {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  26%, 45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-check-inside .la-map-pin-check-inside__pin, .la-map-pin-check-inside .la-map-pin-check-inside__check { animation: none !important; } }
`

export function MapPinCheckInsideIcon({ size = 24, animate, className, ...props }: MapPinCheckInsideIconProps) {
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
      className={`la-map-pin-check-inside${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-check-inside__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <path className="la-map-pin-check-inside__check" pathLength={1} d="m9 10 2 2 4-4" />
      </g>
    </svg>
  )
}

export default MapPinCheckInsideIcon
