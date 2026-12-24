import { type SVGProps, useId } from 'react'

export interface MapPinSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// So what is there? The pin is plucked up, hangs, drops and sticks by its tip, and the hit sends the ink shooting
// up it until it is solid; the magnifying glass swings up into its head for a closer look, and in the round window
// it is somebody's house, with the light on; then it goes back to its corner and the ink runs out. The hole in the
// ink rides with the lens: a halo around it at first, only the glass once it sits in the head.
const css = `
.la-map-pin-search .la-map-pin-search__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-search .la-map-pin-search__lens { transform-box: view-box; transform-origin: 18px 18px; }
.la-map-pin-search .la-map-pin-search__hole { transform-box: view-box; transform-origin: 18px 18px; }
.la-map-pin-search .la-map-pin-search__fx-ink, .la-map-pin-search .la-map-pin-search__fx-house { opacity: 0; }
.la-map-pin-search:hover .la-map-pin-search__pin, .la-map-pin-search.la-on .la-map-pin-search__pin { animation: la-map-pin-search-pin 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__dot, .la-map-pin-search.la-on .la-map-pin-search__dot { animation: la-map-pin-search-dot 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__eye, .la-map-pin-search.la-on .la-map-pin-search__eye { animation: la-map-pin-search-eye 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__level, .la-map-pin-search.la-on .la-map-pin-search__level { animation: la-map-pin-search-level 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__fx-ink, .la-map-pin-search.la-on .la-map-pin-search__fx-ink { animation: la-map-pin-search-show-ink 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__lens, .la-map-pin-search.la-on .la-map-pin-search__lens { animation: la-map-pin-search-lens 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__glass, .la-map-pin-search.la-on .la-map-pin-search__glass { animation: la-map-pin-search-glass 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__hole, .la-map-pin-search.la-on .la-map-pin-search__hole { animation: la-map-pin-search-hole 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__grip, .la-map-pin-search.la-on .la-map-pin-search__grip { animation: la-map-pin-search-grip 1.42s both; }
.la-map-pin-search:hover .la-map-pin-search__fx-house, .la-map-pin-search.la-on .la-map-pin-search__fx-house { animation: la-map-pin-search-show-house 1.42s both; }
@keyframes la-map-pin-search-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  16.901% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  23.944% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.986% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  35.915% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  60.563%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-search-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  31.338% { opacity: 0; animation-timing-function: steps(1, end); }
  86.62%, 100% { opacity: 1; }
}
@keyframes la-map-pin-search-eye {
  0% { transform: none; animation-timing-function: linear; }
  23.944% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.282% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.915% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57.746%, 100% { transform: none; }
}
@keyframes la-map-pin-search-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  30.986% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.141% { transform: none; animation-timing-function: linear; }
  80.986% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.07% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  97.887%, 100% { transform: none; }
}
@keyframes la-map-pin-search-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.986% { opacity: 1; animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; }
}
@keyframes la-map-pin-search-lens {
  0% { transform: none; animation-timing-function: linear; }
  33.803% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  47.887% { transform: translate(-6px, -8px) rotate(45deg) scale(2.15); animation-timing-function: linear; }
  76.056% { transform: translate(-6px, -8px) rotate(45deg) scale(2.15); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90.845%, 100% { transform: none; }
}
@keyframes la-map-pin-search-glass {
  0% { stroke-width: 2px; animation-timing-function: linear; }
  33.803% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  47.887% { stroke-width: 1px; animation-timing-function: linear; }
  76.056% { stroke-width: 1px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90.845%, 100% { stroke-width: 2px; }
}
@keyframes la-map-pin-search-hole {
  0% { transform: none; r: 5.6px; animation-timing-function: linear; }
  33.803% { transform: none; r: 5.6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  47.887% { transform: translate(-6px, -8px) rotate(45deg) scale(2.15); r: 2.5px; animation-timing-function: linear; }
  76.056% { transform: translate(-6px, -8px) rotate(45deg) scale(2.15); r: 2.5px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90.845%, 100% { transform: none; r: 5.6px; }
}
@keyframes la-map-pin-search-grip {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42.254% { opacity: 0; animation-timing-function: steps(1, end); }
  79.577%, 100% { opacity: 1; }
}
@keyframes la-map-pin-search-show-house {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.437% { opacity: 1; animation-timing-function: steps(1, end); }
  81.69%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-search .la-map-pin-search__pin, .la-map-pin-search .la-map-pin-search__dot, .la-map-pin-search .la-map-pin-search__eye, .la-map-pin-search .la-map-pin-search__level, .la-map-pin-search .la-map-pin-search__fx-ink, .la-map-pin-search .la-map-pin-search__lens, .la-map-pin-search .la-map-pin-search__glass, .la-map-pin-search .la-map-pin-search__hole, .la-map-pin-search .la-map-pin-search__grip, .la-map-pin-search .la-map-pin-search__fx-house { animation: none !important; } }
`

export function MapPinSearchIcon({ size = 24, animate, className, ...props }: MapPinSearchIconProps) {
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
      className={`la-map-pin-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-search-level-${uid}`}>
          <path className="la-map-pin-search__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-search-window-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-search__eye" cx="12" cy="10" r="2.2" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-map-pin-search-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-search__hole"  cx="18" cy="18" r="5.6" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`la-map-pin-search-glass-${uid}`}>
          <circle className="la-map-pin-search__lens" cx="18" cy="18" r="2.5" />
        </clipPath>
      </defs>
      <g className="la-map-pin-search__pin">
        <path d="M12.248 21.969a1 1 0 0 1-.849-.17C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0q-.001.63-.112 1.262" />
        <circle className="la-map-pin-search__dot" cx="12" cy="10" r="3" />
      </g>
      <g mask={`url(#la-map-pin-search-beside-${uid})`}>
        <g className="la-map-pin-search__pin">
          <g mask={`url(#la-map-pin-search-window-${uid})`}>
            <g clipPath={`url(#la-map-pin-search-level-${uid})`}>
              <path className="la-map-pin-search__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
            </g>
          </g>
        </g>
      </g>
      <g clipPath={`url(#la-map-pin-search-glass-${uid})`}>
        <path className="la-map-pin-search__fx-house" fill="currentColor" stroke="none" d="M12 5.9 7.7 9.8h1.2v3.8h2.2v-2.4h1.8v2.4h2.2V9.8h1.2z" />
      </g>
      <g className="la-map-pin-search__lens">
        <g className="la-map-pin-search__glass">
          <path className="la-map-pin-search__grip" d="m22 22-1.88-1.88" />
          <circle cx="18" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default MapPinSearchIcon
