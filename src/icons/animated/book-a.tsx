import { useId, type SVGProps } from 'react'

export interface BookAIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Lettered: the A is rubbed out while the pages flick (crossbar first, then the legs back down to the left foot),
// and after the slap it is written again in one stroke up and down, and the crossbar is struck across.
const css = `
.la-book-a__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-a__fx-flap { opacity: 0; }
.la-book-a__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-a__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-a__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-a:hover .la-book-a__body, .la-book-a.la-on .la-book-a__body { animation: la-book-a-tip 1.2s both; }
.la-book-a:hover .la-book-a__fx-flap, .la-book-a.la-on .la-book-a__fx-flap { animation: la-book-a-show 1.2s linear both; }
.la-book-a:hover .la-book-a__fx-flap-fold, .la-book-a.la-on .la-book-a__fx-flap-fold { animation: la-book-a-flap 1.2s both; }
.la-book-a:hover .la-book-a__cut, .la-book-a.la-on .la-book-a__cut { animation: la-book-a-cut 1.2s both; }
.la-book-a:hover .la-book-a__cover, .la-book-a.la-on .la-book-a__cover { animation: la-book-a-cover 1.2s both; }
.la-book-a:hover .la-book-a__legs, .la-book-a.la-on .la-book-a__legs { animation: la-book-a-legs 1.2s both; }
.la-book-a:hover .la-book-a__bar, .la-book-a.la-on .la-book-a__bar { animation: la-book-a-bar 1.2s both; }
@keyframes la-book-a-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.67% { transform: rotate(-3deg); }
  30% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  44.17% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  53.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  63.33%, 100% { transform: none; }
}
@keyframes la-book-a-show {
  0%, 2.5% { opacity: 0; }
  2.6%, 35% { opacity: 1; }
  35.1%, 100% { opacity: 0; }
}
@keyframes la-book-a-flap {
  0%, 2.5% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  30% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  35%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-a-cut {
  0%, 2.5% { transform: none; }
  2.6% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  23.33% { transform: translateX(-5.25px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-7px); animation-timing-function: ease-in; }
  35% { transform: translateX(-5.6px); }
  35.1%, 100% { transform: none; }
}
@keyframes la-book-a-cover {
  0%, 2.5% { transform: scale(0); }
  2.6% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); animation-timing-function: ease-in-out; }
  30% { transform: none; animation-timing-function: ease-in; }
  35% { transform: scale(0.8); }
  35.1%, 100% { transform: scale(0); }
}
@keyframes la-book-a-legs {
  0%, 3.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  19.17%, 37.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  61.67%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-a-bar {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  7.5%, 63.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  73.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-a .la-book-a__body, .la-book-a .la-book-a__fx-flap, .la-book-a .la-book-a__fx-flap-fold, .la-book-a .la-book-a__cut, .la-book-a .la-book-a__cover, .la-book-a .la-book-a__legs, .la-book-a .la-book-a__bar { animation: none !important; } }
`

export function BookAIcon({ size = 24, animate, className, ...props }: BookAIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-a-cut-${uid}`
  const coverId = `la-book-a-cover-${uid}`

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
      className={`la-book-a${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-a__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-a__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-a__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
          <path className="la-book-a__legs" pathLength={1} d="m8 13 4-7 4 7" />
          <path className="la-book-a__bar" pathLength={1} d="M9.1 11h5.7" />
        </g>
        <g className="la-book-a__fx-flap">
          <g className="la-book-a__fx-flap-fold">
            <path className="la-book-a__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-a__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookAIcon
