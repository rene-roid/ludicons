import { useId, type SVGProps } from 'react'

export interface BookDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Downloading: the arrow winds up and stabs down into the book twice, and each push flips the corner up as the
// pages come in; then the corner slaps shut and the arrow bobs back to rest.
const css = `
.la-book-down__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-down__fx-flap { opacity: 0; }
.la-book-down__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-down__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-down__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-down:hover .la-book-down__body, .la-book-down.la-on .la-book-down__body { animation: la-book-down-tip 1.15s both; }
.la-book-down:hover .la-book-down__fx-flap, .la-book-down.la-on .la-book-down__fx-flap { animation: la-book-down-show 1.15s linear both; }
.la-book-down:hover .la-book-down__fx-flap-fold, .la-book-down.la-on .la-book-down__fx-flap-fold { animation: la-book-down-flap 1.15s both; }
.la-book-down:hover .la-book-down__cut, .la-book-down.la-on .la-book-down__cut { animation: la-book-down-cut 1.15s both; }
.la-book-down:hover .la-book-down__cover, .la-book-down.la-on .la-book-down__cover { animation: la-book-down-cover 1.15s both; }
.la-book-down:hover .la-book-down__arrow, .la-book-down.la-on .la-book-down__arrow { animation: la-book-down-pump 1.15s both; }
@keyframes la-book-down-tip {
  0% { transform: none; }
  17.83% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  26.09% { transform: rotate(-2.5deg); animation-timing-function: ease-in-out; }
  34.35% { transform: rotate(-1.8deg); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  40.87% { transform: rotate(-3.5deg); }
  45.22% { transform: rotate(-3.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.3% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  69.57% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-book-down-show {
  0%, 19.13% { opacity: 0; }
  19.23%, 50.43% { opacity: 1; }
  50.53%, 100% { opacity: 0; }
}
@keyframes la-book-down-flap {
  0%, 19.13% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  27.83% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  34.35% { transform: scale(0.78); stroke-width: 2.56px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  40.87% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-down-cut {
  0%, 19.13% { transform: none; }
  19.23% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  27.83% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  34.35% { transform: translateX(-5.46px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  40.87% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translateX(-5.6px); }
  50.53%, 100% { transform: none; }
}
@keyframes la-book-down-cover {
  0%, 19.13% { transform: scale(0); }
  19.23% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  27.83% { transform: none; animation-timing-function: ease-in-out; }
  34.35% { transform: scale(0.78); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  40.87% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: scale(0.8); }
  50.53%, 100% { transform: scale(0); }
}
@keyframes la-book-down-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  13.04% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.13% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  27.83% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.35% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  48.7% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  57.39% { transform: translateY(.3px); animation-timing-function: ease-in-out; }
  66.09%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-down .la-book-down__body, .la-book-down .la-book-down__fx-flap, .la-book-down .la-book-down__fx-flap-fold, .la-book-down .la-book-down__cut, .la-book-down .la-book-down__cover, .la-book-down .la-book-down__arrow { animation: none !important; } }
`

export function BookDownIcon({ size = 24, animate, className, ...props }: BookDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-down-cut-${uid}`
  const coverId = `la-book-down-cover-${uid}`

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
      className={`la-book-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-down__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-down__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-down__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
  <g className="la-book-down__arrow">
    <path d="M12 13V7" />
    <path d="m9 10 3 3 3-3" />
  </g>
        </g>
        <g className="la-book-down__fx-flap">
          <g className="la-book-down__fx-flap-fold">
            <path className="la-book-down__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-down__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookDownIcon
