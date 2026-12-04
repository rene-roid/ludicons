import { useId, type SVGProps } from 'react'

export interface BookPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// A book added: the plus spins away with the flicking pages, then spins back in after the slap and overshoots.
const css = `
.la-book-plus__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-plus__fx-flap { opacity: 0; }
.la-book-plus__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-plus__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-plus__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-book-plus:hover .la-book-plus__body, .la-book-plus.la-on .la-book-plus__body { animation: la-book-plus-tip 1.2s both; }
.la-book-plus:hover .la-book-plus__fx-flap, .la-book-plus.la-on .la-book-plus__fx-flap { animation: la-book-plus-show 1.2s linear both; }
.la-book-plus:hover .la-book-plus__fx-flap-fold, .la-book-plus.la-on .la-book-plus__fx-flap-fold { animation: la-book-plus-flap 1.2s both; }
.la-book-plus:hover .la-book-plus__cut, .la-book-plus.la-on .la-book-plus__cut { animation: la-book-plus-cut 1.2s both; }
.la-book-plus:hover .la-book-plus__cover, .la-book-plus.la-on .la-book-plus__cover { animation: la-book-plus-cover 1.2s both; }
.la-book-plus:hover .la-book-plus__plus, .la-book-plus.la-on .la-book-plus__plus { animation: la-book-plus-spin 1.2s both; }
@keyframes la-book-plus-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.67% { transform: rotate(-3deg); }
  30% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  44.17% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  53.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  63.33%, 100% { transform: none; }
}
@keyframes la-book-plus-show {
  0%, 2.5% { opacity: 0; }
  2.6%, 35% { opacity: 1; }
  35.1%, 100% { opacity: 0; }
}
@keyframes la-book-plus-flap {
  0%, 2.5% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  30% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  35%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-plus-cut {
  0%, 2.5% { transform: none; }
  2.6% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  23.33% { transform: translateX(-5.25px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-7px); animation-timing-function: ease-in; }
  35% { transform: translateX(-5.6px); }
  35.1%, 100% { transform: none; }
}
@keyframes la-book-plus-cover {
  0%, 2.5% { transform: scale(0); }
  2.6% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); animation-timing-function: ease-in-out; }
  30% { transform: none; animation-timing-function: ease-in; }
  35% { transform: scale(0.8); }
  35.1%, 100% { transform: scale(0); }
}
@keyframes la-book-plus-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  19.17% { transform: rotate(90deg) scale(0); }
  19.25%, 37.5% { transform: rotate(-90deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67% { transform: rotate(10deg) scale(1.2); animation-timing-function: ease-in-out; }
  66.67% { transform: rotate(-4deg) scale(.95); animation-timing-function: ease-in-out; }
  76.67% { transform: rotate(1deg) scale(1.02); animation-timing-function: ease-in-out; }
  85.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-plus .la-book-plus__body, .la-book-plus .la-book-plus__fx-flap, .la-book-plus .la-book-plus__fx-flap-fold, .la-book-plus .la-book-plus__cut, .la-book-plus .la-book-plus__cover, .la-book-plus .la-book-plus__plus { animation: none !important; } }
`

export function BookPlusIcon({ size = 24, animate, className, ...props }: BookPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-plus-cut-${uid}`
  const coverId = `la-book-plus-cover-${uid}`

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
      className={`la-book-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-plus__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-plus__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-plus__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
          <g className="la-book-plus__plus">
            <path d="M12 7v6" />
            <path d="M9 10h6" />
          </g>
        </g>
        <g className="la-book-plus__fx-flap">
          <g className="la-book-plus__fx-flap-fold">
            <path className="la-book-plus__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-plus__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookPlusIcon
