import type { SVGProps } from 'react'

export interface MapPinCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). The check draws its long stroke back while the pin is up and flicks it out as the pin lands.
const css = `
.la-map-pin-check .la-map-pin-check__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-check:hover .la-map-pin-check__pin, .la-map-pin-check.la-on .la-map-pin-check__pin { animation: la-map-pin-check-drop 1s both; }
.la-map-pin-check:hover .la-map-pin-check__dot, .la-map-pin-check.la-on .la-map-pin-check__dot { animation: la-map-pin-check-lag 1s both; }
.la-map-pin-check:hover .la-map-pin-check__check, .la-map-pin-check.la-on .la-map-pin-check__check { animation: la-map-pin-check-flick 1s both; }
@keyframes la-map-pin-check-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-check-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-check-flick {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  26%, 45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-check .la-map-pin-check__pin, .la-map-pin-check .la-map-pin-check__dot, .la-map-pin-check .la-map-pin-check__check { animation: none !important; } }
`

export function MapPinCheckIcon({ size = 24, animate, className, ...props }: MapPinCheckIconProps) {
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
      className={`la-map-pin-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-check__pin">
        <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .813-.728" />
        <circle className="la-map-pin-check__dot" cx="12" cy="10" r="3" />
      </g>
      <path className="la-map-pin-check__check" pathLength={1} d="m16 18 2 2 4-4" />
    </svg>
  )
}

export default MapPinCheckIcon
