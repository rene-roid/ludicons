import type { SVGProps } from 'react'

export interface MapPinnedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pinned down: the pin is plucked out like the rest of map-pin-*, and straight away the wind gets under the map and lifts it,
// a ripple runs through the sheet; the pin drops, goes in by its tip and nails it flat to the table again.
// The sheet flaps as a path of its own; its rest shape is the drawn one.
const css = `
.la-map-pinned .la-map-pinned__pin { transform-box: view-box; transform-origin: 12px 17.3px; }
.la-map-pinned:hover .la-map-pinned__pin, .la-map-pinned.la-on .la-map-pinned__pin { animation: la-map-pinned-drop 1.05s both; }
.la-map-pinned:hover .la-map-pinned__dot, .la-map-pinned.la-on .la-map-pinned__dot { animation: la-map-pinned-lag 1.05s both; }
.la-map-pinned:hover .la-map-pinned__sheet, .la-map-pinned.la-on .la-map-pinned__sheet { animation: la-map-pinned-flap 1.05s both; }
@keyframes la-map-pinned-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19.05% { transform: translateY(-2.9px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  47.62% { transform: translateY(-2.9px) rotate(-13deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.14%, 62.86% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pinned-lag {
  0%, 47.62% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.19% { transform: translateY(-1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.86% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-map-pinned-flap {
  0%, 8.57% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 22 14.78 22 20.34 22A1.5 1.5 0 0 0 21.79 20.1L20.69 15.75A1 1 0 0 0 19.72 15H19.53"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.81% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 23 14.78 19.6 19.74 18A1.5 1.5 0 0 0 21.19 16.1L20.09 11.75A1 1 0 0 0 19.12 11H18.93"); animation-timing-function: ease-in-out; }
  35.24% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 20 14.78 18.2 20.04 19.6A1.5 1.5 0 0 0 21.49 17.7L20.39 13.35A1 1 0 0 0 19.42 12.6H19.23"); animation-timing-function: ease-in-out; }
  47.62% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 23 14.78 19.2 19.64 17.4A1.5 1.5 0 0 0 21.09 15.5L19.99 11.15A1 1 0 0 0 19.02 10.4H18.83"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.14%, 62.86% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 22.6 14.78 22.6 20.34 22A1.5 1.5 0 0 0 21.79 20.1L20.69 15.75A1 1 0 0 0 19.72 15H19.53"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.19%, 100% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 22 14.78 22 20.34 22A1.5 1.5 0 0 0 21.79 20.1L20.69 15.75A1 1 0 0 0 19.72 15H19.53"); }
}
@media (prefers-reduced-motion: reduce) { .la-map-pinned .la-map-pinned__pin, .la-map-pinned .la-map-pinned__dot, .la-map-pinned .la-map-pinned__sheet { animation: none !important; } }
`

export function MapPinnedIcon({ size = 24, animate, className, ...props }: MapPinnedIconProps) {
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
      className={`la-map-pinned${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pinned__pin">
        <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />
        <circle className="la-map-pinned__dot" cx="12" cy="8" r="2" />
      </g>
      <path className="la-map-pinned__sheet" d="M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197" />
    </svg>
  )
}

export default MapPinnedIcon
