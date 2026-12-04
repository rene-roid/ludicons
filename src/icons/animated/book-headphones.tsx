import { useId, type SVGProps } from 'react'

export interface BookHeadphonesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Listening: once the book slaps shut the music starts, and the headphones nod to the beat, tipping one way and
// the other with a dip on each beat while the ear cups thump.
const css = `
.la-book-headphones__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-headphones__fx-flap { opacity: 0; }
.la-book-headphones__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-headphones__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-headphones__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-headphones__phones { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-headphones__cup { transform-box: fill-box; transform-origin: center; }
.la-book-headphones:hover .la-book-headphones__body, .la-book-headphones.la-on .la-book-headphones__body { animation: la-book-headphones-tip 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-flap, .la-book-headphones.la-on .la-book-headphones__fx-flap { animation: la-book-headphones-show 1.2s linear both; }
.la-book-headphones:hover .la-book-headphones__fx-flap-fold, .la-book-headphones.la-on .la-book-headphones__fx-flap-fold { animation: la-book-headphones-flap 1.2s both; }
.la-book-headphones:hover .la-book-headphones__cut, .la-book-headphones.la-on .la-book-headphones__cut { animation: la-book-headphones-cut 1.2s both; }
.la-book-headphones:hover .la-book-headphones__cover, .la-book-headphones.la-on .la-book-headphones__cover { animation: la-book-headphones-cover 1.2s both; }
.la-book-headphones:hover .la-book-headphones__phones, .la-book-headphones.la-on .la-book-headphones__phones { animation: la-book-headphones-bob 1.2s both; }
.la-book-headphones:hover .la-book-headphones__cup, .la-book-headphones.la-on .la-book-headphones__cup { animation: la-book-headphones-thump 1.2s both; }
@keyframes la-book-headphones-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.67% { transform: rotate(-3deg); }
  30% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  44.17% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  53.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  63.33%, 100% { transform: none; }
}
@keyframes la-book-headphones-show {
  0%, 2.5% { opacity: 0; }
  2.6%, 35% { opacity: 1; }
  35.1%, 100% { opacity: 0; }
}
@keyframes la-book-headphones-flap {
  0%, 2.5% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  30% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  35%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-headphones-cut {
  0%, 2.5% { transform: none; }
  2.6% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  23.33% { transform: translateX(-5.25px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-7px); animation-timing-function: ease-in; }
  35% { transform: translateX(-5.6px); }
  35.1%, 100% { transform: none; }
}
@keyframes la-book-headphones-cover {
  0%, 2.5% { transform: scale(0); }
  2.6% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); animation-timing-function: ease-in-out; }
  30% { transform: none; animation-timing-function: ease-in; }
  35% { transform: scale(0.8); }
  35.1%, 100% { transform: scale(0); }
}
@keyframes la-book-headphones-bob {
  0%, 35.83% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  46.67% { transform: translateY(.8px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57.5% { transform: translateY(-.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  68.33% { transform: translateY(.8px) rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  79.17% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  89.17%, 100% { transform: none; }
}
@keyframes la-book-headphones-thump {
  0%, 41.67% { transform: none; animation-timing-function: ease-in; }
  46.67% { transform: scale(1.3); animation-timing-function: ease-out; }
  57.5% { transform: none; animation-timing-function: ease-in; }
  68.33% { transform: scale(1.28); animation-timing-function: ease-out; }
  79.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-headphones .la-book-headphones__body, .la-book-headphones .la-book-headphones__fx-flap, .la-book-headphones .la-book-headphones__fx-flap-fold, .la-book-headphones .la-book-headphones__cut, .la-book-headphones .la-book-headphones__cover, .la-book-headphones .la-book-headphones__phones, .la-book-headphones .la-book-headphones__cup { animation: none !important; } }
`

export function BookHeadphonesIcon({ size = 24, animate, className, ...props }: BookHeadphonesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-headphones-cut-${uid}`
  const coverId = `la-book-headphones-cover-${uid}`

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
      className={`la-book-headphones${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-headphones__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-headphones__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-headphones__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
          <g className="la-book-headphones__phones">
            <path d="M8 12v-2a4 4 0 0 1 8 0v2" />
            <circle className="la-book-headphones__cup" cx="15" cy="12" r="1" />
            <circle className="la-book-headphones__cup" cx="9" cy="12" r="1" />
          </g>
        </g>
        <g className="la-book-headphones__fx-flap">
          <g className="la-book-headphones__fx-flap-fold">
            <path className="la-book-headphones__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-headphones__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookHeadphonesIcon
