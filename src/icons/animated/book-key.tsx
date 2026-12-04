import { useId, type SVGProps } from 'react'

export interface BookKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Unlocked: the key is pushed in and jiggled, then turned hard with a click, and the book springs open at the
// corner; it slaps shut and the key swings back to rest.
const css = `
.la-book-key__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-key__fx-flap { opacity: 0; }
.la-book-key__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-key__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-key__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-key__key { transform-box: view-box; transform-origin: 17px 3px; }
.la-book-key:hover .la-book-key__body, .la-book-key.la-on .la-book-key__body { animation: la-book-key-tip 1.15s both; }
.la-book-key:hover .la-book-key__fx-flap, .la-book-key.la-on .la-book-key__fx-flap { animation: la-book-key-show 1.15s linear both; }
.la-book-key:hover .la-book-key__fx-flap-fold, .la-book-key.la-on .la-book-key__fx-flap-fold { animation: la-book-key-flap 1.15s both; }
.la-book-key:hover .la-book-key__cut, .la-book-key.la-on .la-book-key__cut { animation: la-book-key-cut 1.15s both; }
.la-book-key:hover .la-book-key__cover, .la-book-key.la-on .la-book-key__cover { animation: la-book-key-cover 1.15s both; }
.la-book-key:hover .la-book-key__key, .la-book-key.la-on .la-book-key__key { animation: la-book-key-turn 1.15s both; }
@keyframes la-book-key-tip {
  0% { transform: none; }
  40.87% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  53.91% { transform: rotate(-3deg); }
  66.96% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.04% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  80.87% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  89.57% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  98.26%, 100% { transform: none; }
}
@keyframes la-book-key-show {
  0%, 40.87% { opacity: 0; }
  40.97%, 72.17% { opacity: 1; }
  72.27%, 100% { opacity: 0; }
}
@keyframes la-book-key-flap {
  0%, 40.87% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  53.91% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  60.87% { transform: scale(0.78); stroke-width: 2.56px; animation-timing-function: ease-in-out; }
  66.96% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.17%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-key-cut {
  0%, 40.87% { transform: none; }
  40.97% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  53.91% { transform: translateX(-5.8px); animation-timing-function: ease-in-out; }
  60.87% { transform: translateX(-4.52px); animation-timing-function: ease-in-out; }
  66.96% { transform: translateX(-5.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.17% { transform: translateX(-4.64px); }
  72.27%, 100% { transform: none; }
}
@keyframes la-book-key-cover {
  0%, 40.87% { transform: scale(0); }
  40.97% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  53.91% { transform: none; animation-timing-function: ease-in-out; }
  60.87% { transform: scale(0.78); animation-timing-function: ease-in-out; }
  66.96% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.17% { transform: scale(0.8); }
  72.27%, 100% { transform: scale(0); }
}
@keyframes la-book-key-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  7.83% { transform: translateY(-.7px) rotate(-10deg); animation-timing-function: ease-in-out; }
  15.65% { transform: translateY(-.7px) rotate(10deg); animation-timing-function: ease-in-out; }
  21.74% { transform: translateY(-.7px) rotate(-6deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36.52% { transform: translateY(-.7px) rotate(34deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(-.7px) rotate(28deg); animation-timing-function: ease-in-out; }
  73.04% { transform: translateY(-.4px) rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.35% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  91.3% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  98.26%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-key .la-book-key__body, .la-book-key .la-book-key__fx-flap, .la-book-key .la-book-key__fx-flap-fold, .la-book-key .la-book-key__cut, .la-book-key .la-book-key__cover, .la-book-key .la-book-key__key { animation: none !important; } }
`

export function BookKeyIcon({ size = 24, animate, className, ...props }: BookKeyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-key-cut-${uid}`
  const coverId = `la-book-key-cover-${uid}`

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
      className={`la-book-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-key__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-key__cover" x="15.85" y="12.85" width="5.65" height="5.65" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-key__body">
        <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
        <path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
  <g className="la-book-key__key">
    <path d="M17 2v6" />
    <path d="M17 4h2" />
    <circle cx="17" cy="10" r="2" />
  </g>
        </g>
        <g className="la-book-key__fx-flap">
          <g className="la-book-key__fx-flap-fold">
            <path className="la-book-key__fx-flap-crease" d="M16.2 17 20 13.2" />
            <path className="la-book-key__fx-flap-curl" d="M16.2 17Q15.93 13.85 16.47 13.47 16.85 12.93 20 13.2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookKeyIcon
