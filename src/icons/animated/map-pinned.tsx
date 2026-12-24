import { type SVGProps, useId } from 'react'

export interface MapPinnedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pinned down: the pin is plucked out like the rest of map-pin-*, and straight away the wind gets under the map and lifts it,
// a ripple runs through the sheet; the pin drops, goes in by its tip and nails it flat to the table again, and the hit
// sends the ink shooting up the pin until it is solid, its eye opening wide in white; then it stands up straight and the ink runs out.
// The sheet flaps as a path of its own; its rest shape is the drawn one.
const css = `
.la-map-pinned .la-map-pinned__pin { transform-box: view-box; transform-origin: 12px 17.3px; }
.la-map-pinned .la-map-pinned__fx-ink { opacity: 0; }
.la-map-pinned:hover .la-map-pinned__level, .la-map-pinned.la-on .la-map-pinned__level { animation: la-map-pinned-level 1.25s both; }
.la-map-pinned:hover .la-map-pinned__fx-ink, .la-map-pinned.la-on .la-map-pinned__fx-ink { animation: la-map-pinned-show-ink 1.25s both; }
.la-map-pinned:hover .la-map-pinned__pin, .la-map-pinned.la-on .la-map-pinned__pin { animation: la-map-pinned-drop 1.25s both; }
.la-map-pinned:hover .la-map-pinned__dot, .la-map-pinned.la-on .la-map-pinned__dot { animation: la-map-pinned-lag 1.25s both; }
.la-map-pinned:hover .la-map-pinned__ring, .la-map-pinned.la-on .la-map-pinned__ring { animation: la-map-pinned-lag 1.25s both, la-map-pinned-eye 1.25s both; }
.la-map-pinned:hover .la-map-pinned__sheet, .la-map-pinned.la-on .la-map-pinned__sheet { animation: la-map-pinned-flap 1.25s both; }
@keyframes la-map-pinned-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  16% { transform: translateY(-2.9px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  40% { transform: translateY(-2.9px) rotate(-13deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 59.2% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84.8%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pinned-lag {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.2% { transform: translateY(-1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.2% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  81.95%, 100% { transform: none; }
}
@keyframes la-map-pinned-flap {
  0%, 7.2% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 22 14.78 22 20.34 22A1.5 1.5 0 0 0 21.79 20.1L20.69 15.75A1 1 0 0 0 19.72 15H19.53"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 23 14.78 19.6 19.74 18A1.5 1.5 0 0 0 21.19 16.1L20.09 11.75A1 1 0 0 0 19.12 11H18.93"); animation-timing-function: ease-in-out; }
  29.6% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 20 14.78 18.2 20.04 19.6A1.5 1.5 0 0 0 21.49 17.7L20.39 13.35A1 1 0 0 0 19.42 12.6H19.23"); animation-timing-function: ease-in-out; }
  40% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 23 14.78 19.2 19.64 17.4A1.5 1.5 0 0 0 21.09 15.5L19.99 11.15A1 1 0 0 0 19.02 10.4H18.83"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 59.2% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 22.6 14.78 22.6 20.34 22A1.5 1.5 0 0 0 21.79 20.1L20.69 15.75A1 1 0 0 0 19.72 15H19.53"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.47%, 100% { d: path("M4.47 15H4.277A1 1 0 0 0 3.308 15.75L2.211 20.1A1.5 1.5 0 0 0 3.655 22C9.22 22 14.78 22 20.34 22A1.5 1.5 0 0 0 21.79 20.1L20.69 15.75A1 1 0 0 0 19.72 15H19.53"); }
}
@keyframes la-map-pinned-eye {
  0% { r: 2px; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  16%, 40% { r: 2px; stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { r: 2px; stroke-width: 2px; animation-timing-function: linear; }
  52% { r: 2px; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.2%, 76% { r: 2.4px; stroke-width: .8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { r: 2px; stroke-width: 2px; }
}
@keyframes la-map-pinned-level {
  0% { transform: translateY(18px); animation-timing-function: linear; }
  48% { transform: translateY(18px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.4% { transform: none; animation-timing-function: linear; }
  76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: translateY(18px); animation-timing-function: steps(1, end); }
  95%, 100% { transform: none; }
}
@keyframes la-map-pinned-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pinned .la-map-pinned__pin, .la-map-pinned .la-map-pinned__level, .la-map-pinned .la-map-pinned__fx-ink, .la-map-pinned .la-map-pinned__dot, .la-map-pinned .la-map-pinned__ring, .la-map-pinned .la-map-pinned__sheet { animation: none !important; } }
`

export function MapPinnedIcon({ size = 24, animate, className, ...props }: MapPinnedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <clipPath id={`la-map-pinned-level-${uid}`}>
          <path className="la-map-pinned__level" d="M0-1h24v19H0z" />
        </clipPath>
        <mask id={`la-map-pinned-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pinned__dot" cx="12" cy="8" r="2.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-map-pinned__pin">
        <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" />
        <circle className="la-map-pinned__ring" cx="12" cy="8" r="2" />
        <g mask={`url(#la-map-pinned-eye-${uid})`}>
          <g clipPath={`url(#la-map-pinned-level-${uid})`}>
            <path className="la-map-pinned__fx-ink" fill="currentColor" d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0z" />
          </g>
        </g>
      </g>
      <path className="la-map-pinned__sheet" d="M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197" />
    </svg>
  )
}

export default MapPinnedIcon
