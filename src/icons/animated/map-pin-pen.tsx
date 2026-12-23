import type { SVGProps } from 'react'

export interface MapPinPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). While the pin is up the pen writes the new address on the ground beside it, tipping upright as it
// goes; the pin lands on it and the pen swings home as the ink runs out.
const css = `
.la-map-pin-pen .la-map-pin-pen__pin { transform-box: view-box; transform-origin: 10px 22px; }
.la-map-pin-pen .la-map-pin-pen__fx-ink { opacity: 0; }
.la-map-pin-pen .la-map-pin-pen__pen { transform-box: view-box; transform-origin: 13.1px 21.5px; }
.la-map-pin-pen:hover .la-map-pin-pen__pin, .la-map-pin-pen.la-on .la-map-pin-pen__pin { animation: la-map-pin-pen-drop 1.05s both; }
.la-map-pin-pen:hover .la-map-pin-pen__dot, .la-map-pin-pen.la-on .la-map-pin-pen__dot { animation: la-map-pin-pen-lag 1.05s both; }
.la-map-pin-pen:hover .la-map-pin-pen__pen, .la-map-pin-pen.la-on .la-map-pin-pen__pen { animation: la-map-pin-pen-write 1.05s both; }
.la-map-pin-pen:hover .la-map-pin-pen__fx-ink, .la-map-pin-pen.la-on .la-map-pin-pen__fx-ink { animation: la-map-pin-pen-ink 1.05s both; }
@keyframes la-map-pin-pen-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-4.5deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-pen-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-pen-write {
  0%, 10% { transform: translateX(0); animation-timing-function: linear; }
  40%, 48% { transform: translateX(6.3px) rotate(-44deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-map-pin-pen-ink {
  0%, 9.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  10% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  40%, 56% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  76% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; }
  76.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-pen .la-map-pin-pen__pin, .la-map-pin-pen .la-map-pin-pen__dot, .la-map-pin-pen .la-map-pin-pen__pen, .la-map-pin-pen .la-map-pin-pen__fx-ink { animation: none !important; } }
`

export function MapPinPenIcon({ size = 24, animate, className, ...props }: MapPinPenIconProps) {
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
      className={`la-map-pin-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-pen__pin">
        <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468" />
        <circle className="la-map-pin-pen__dot" cx="10" cy="10" r="3" />
      </g>
      <path className="la-map-pin-pen__fx-ink" pathLength={1} d="M13.4 21.5h6" />
      <path className="la-map-pin-pen__pen" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default MapPinPenIcon
