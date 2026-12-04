import { useId, type SVGProps } from 'react'

export interface BookImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// A pop-up picture: as the corner is peeled the hill folds down flat onto the edge and the sun ducks, and
// when the book slaps shut the hill springs up past its height and the sun pops back, both wobbling to rest.
const css = `
.la-book-image__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-image__fx-flap { opacity: 0; }
.la-book-image__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-image__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-image__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-image__hill { transform-box: view-box; transform-origin: 12px 17px; }
.la-book-image__sun { transform-box: fill-box; transform-origin: center; }
.la-book-image:hover .la-book-image__body, .la-book-image.la-on .la-book-image__body { animation: la-book-image-tip 1.2s both; }
.la-book-image:hover .la-book-image__fx-flap, .la-book-image.la-on .la-book-image__fx-flap { animation: la-book-image-show 1.2s linear both; }
.la-book-image:hover .la-book-image__fx-flap-fold, .la-book-image.la-on .la-book-image__fx-flap-fold { animation: la-book-image-flap 1.2s both; }
.la-book-image:hover .la-book-image__cut, .la-book-image.la-on .la-book-image__cut { animation: la-book-image-cut 1.2s both; }
.la-book-image:hover .la-book-image__cover, .la-book-image.la-on .la-book-image__cover { animation: la-book-image-cover 1.2s both; }
.la-book-image:hover .la-book-image__hill, .la-book-image.la-on .la-book-image__hill { animation: la-book-image-pop 1.2s both; }
.la-book-image:hover .la-book-image__sun, .la-book-image.la-on .la-book-image__sun { animation: la-book-image-sun 1.2s both; }
@keyframes la-book-image-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.67% { transform: rotate(-3deg); }
  30% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  44.17% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  53.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  63.33%, 100% { transform: none; }
}
@keyframes la-book-image-show {
  0%, 2.5% { opacity: 0; }
  2.6%, 35% { opacity: 1; }
  35.1%, 100% { opacity: 0; }
}
@keyframes la-book-image-flap {
  0%, 2.5% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  30% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  35%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-image-cut {
  0%, 2.5% { transform: none; }
  2.6% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  23.33% { transform: translateX(-5.25px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-7px); animation-timing-function: ease-in; }
  35% { transform: translateX(-5.6px); }
  35.1%, 100% { transform: none; }
}
@keyframes la-book-image-cover {
  0%, 2.5% { transform: scale(0); }
  2.6% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); animation-timing-function: ease-in-out; }
  30% { transform: none; animation-timing-function: ease-in; }
  35% { transform: scale(0.8); }
  35.1%, 100% { transform: scale(0); }
}
@keyframes la-book-image-pop {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  16.67%, 35.83% { transform: scaleY(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17% { transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  51.67% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  59.17% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  66.67%, 100% { transform: none; }
}
@keyframes la-book-image-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.33%, 40% { transform: translateY(1.2px) scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.33% { transform: translateY(-.8px) scale(1.3); animation-timing-function: ease-in-out; }
  55.83% { transform: scale(.9); animation-timing-function: ease-in-out; }
  63.33% { transform: scale(1.05); animation-timing-function: ease-in-out; }
  70.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-image .la-book-image__body, .la-book-image .la-book-image__fx-flap, .la-book-image .la-book-image__fx-flap-fold, .la-book-image .la-book-image__cut, .la-book-image .la-book-image__cover, .la-book-image .la-book-image__hill, .la-book-image .la-book-image__sun { animation: none !important; } }
`

export function BookImageIcon({ size = 24, animate, className, ...props }: BookImageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-image-cut-${uid}`
  const coverId = `la-book-image-cover-${uid}`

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
      className={`la-book-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-image__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-image__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-image__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
  <path className="la-book-image__hill" d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
  <circle className="la-book-image__sun" cx="10" cy="8" r="2" />
        </g>
        <g className="la-book-image__fx-flap">
          <g className="la-book-image__fx-flap-fold">
            <path className="la-book-image__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-image__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookImageIcon
