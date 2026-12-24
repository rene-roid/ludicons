import { type SVGProps, useId } from 'react'

export interface MapPinSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). So what is there? The magnifying glass swings up into the head of the pin
// for a closer look, and through it the dot turns out to be a house; then it goes back to its corner.
// A mask that rides with the lens takes the dot away under it, and a clip shows the house only through the glass.
const css = `
.la-map-pin-search .la-map-pin-search__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-search .la-map-pin-search__lens { transform-box: view-box; transform-origin: 18px 18px; }
.la-map-pin-search .la-map-pin-search__fx-rest, .la-map-pin-search .la-map-pin-search__fx-house { opacity: 0; }
.la-map-pin-search:hover .la-map-pin-search__pin, .la-map-pin-search.la-on .la-map-pin-search__pin { animation: la-map-pin-search-drop 1.26s both; }
.la-map-pin-search:hover .la-map-pin-search__dot, .la-map-pin-search.la-on .la-map-pin-search__dot { animation: la-map-pin-search-lag 1.26s both; }
.la-map-pin-search:hover .la-map-pin-search__lens, .la-map-pin-search.la-on .la-map-pin-search__lens { animation: la-map-pin-search-fly 1.26s both; }
.la-map-pin-search:hover .la-map-pin-search__glass, .la-map-pin-search.la-on .la-map-pin-search__glass { animation: la-map-pin-search-weight 1.26s both; }
.la-map-pin-search:hover .la-map-pin-search__fx-rest, .la-map-pin-search.la-on .la-map-pin-search__fx-rest { animation: la-map-pin-search-heal 1.26s both; }
.la-map-pin-search:hover .la-map-pin-search__fx-house, .la-map-pin-search.la-on .la-map-pin-search__fx-house { animation: la-map-pin-search-house 1.26s both; }
@keyframes la-map-pin-search-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19.05% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  26.98% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.92%, 40.48% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57.14%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-search-lag {
  0%, 26.98% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.13% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.48% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  65.08%, 100% { transform: none; }
}
@keyframes la-map-pin-search-fly {
  0%, 34.13% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  53.97%, 80.16% { transform: translate(-6px, -8px) rotate(45deg) scale(1.4); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98.41%, 100% { transform: none; }
}
@keyframes la-map-pin-search-weight {
  0%, 34.13% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  53.97%, 80.16% { stroke-width: 1.43px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98.41%, 100% { stroke-width: 2px; }
}
@keyframes la-map-pin-search-heal {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  38.89% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  52.38% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  82.54% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  92.86% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  92.94%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@keyframes la-map-pin-search-house {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.1% { opacity: 1; animation-timing-function: steps(1, end); }
  95.24%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-search .la-map-pin-search__pin, .la-map-pin-search .la-map-pin-search__dot, .la-map-pin-search .la-map-pin-search__lens, .la-map-pin-search .la-map-pin-search__glass, .la-map-pin-search .la-map-pin-search__fx-rest, .la-map-pin-search .la-map-pin-search__fx-house { animation: none !important; } }
`

export function MapPinSearchIcon({ size = 24, animate, className, ...props }: MapPinSearchIconProps) {
  const id = `la-map-pin-search-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-map-pin-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <circle className="la-map-pin-search__lens" cx="18" cy="18" r="3.4" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-glass`}><circle className="la-map-pin-search__lens" cx="18" cy="18" r="2.6" /></clipPath>
      </defs>
      <g className="la-map-pin-search__pin">
        <path d="M12.248 21.969a1 1 0 0 1-.849-.17C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0q-.001.63-.112 1.262" />
        <path className="la-map-pin-search__fx-rest" pathLength={1} d="M19.888 11.262C18.95 15.71 14.29 20.34 12.601 21.799a1 1 0 0 1-.353.17" />
      </g>
      <g mask={`url(#${id}-away)`}>
        <g className="la-map-pin-search__pin">
          <circle className="la-map-pin-search__dot" cx="12" cy="10" r="3" />
        </g>
      </g>
      <g clipPath={`url(#${id}-glass)`}>
        <path className="la-map-pin-search__fx-house" d="M12 7.2 8.8 9.8h.7v2.9h1.7v-1.7h1.6v1.7h1.7V9.8h.7z" fill="currentColor" stroke="none" />
      </g>
      <g className="la-map-pin-search__lens">
        <g className="la-map-pin-search__glass">
          <path d="m22 22-1.88-1.88" />
          <circle cx="18" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default MapPinSearchIcon
