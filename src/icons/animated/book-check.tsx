import { useId, type SVGProps } from 'react'

export interface BookCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Read to the end: the check is rewound while the pages flick, then ticked again once the book slaps shut, with a pop.
const css = `
.la-book-check__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-check__fx-flap { opacity: 0; }
.la-book-check__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-check__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-check__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-check__tick { transform-box: fill-box; transform-origin: center; }
.la-book-check:hover .la-book-check__body, .la-book-check.la-on .la-book-check__body { animation: la-book-check-tip 1.2s both; }
.la-book-check:hover .la-book-check__fx-flap, .la-book-check.la-on .la-book-check__fx-flap { animation: la-book-check-show 1.2s linear both; }
.la-book-check:hover .la-book-check__fx-flap-fold, .la-book-check.la-on .la-book-check__fx-flap-fold { animation: la-book-check-flap 1.2s both; }
.la-book-check:hover .la-book-check__cut, .la-book-check.la-on .la-book-check__cut { animation: la-book-check-cut 1.2s both; }
.la-book-check:hover .la-book-check__cover, .la-book-check.la-on .la-book-check__cover { animation: la-book-check-cover 1.2s both; }
.la-book-check:hover .la-book-check__check, .la-book-check.la-on .la-book-check__check { animation: la-book-check-rewrite 1.2s both; }
.la-book-check:hover .la-book-check__tick, .la-book-check.la-on .la-book-check__tick { animation: la-book-check-pop 1.2s both; }
@keyframes la-book-check-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.67% { transform: rotate(-3deg); }
  30% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  44.17% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  53.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  63.33%, 100% { transform: none; }
}
@keyframes la-book-check-show {
  0%, 2.5% { opacity: 0; }
  2.6%, 35% { opacity: 1; }
  35.1%, 100% { opacity: 0; }
}
@keyframes la-book-check-flap {
  0%, 2.5% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  30% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  35%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-check-cut {
  0%, 2.5% { transform: none; }
  2.6% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  23.33% { transform: translateX(-5.25px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-7px); animation-timing-function: ease-in; }
  35% { transform: translateX(-5.6px); }
  35.1%, 100% { transform: none; }
}
@keyframes la-book-check-cover {
  0%, 2.5% { transform: scale(0); }
  2.6% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.67% { transform: none; animation-timing-function: ease-in-out; }
  23.33% { transform: scale(0.75); animation-timing-function: ease-in-out; }
  30% { transform: none; animation-timing-function: ease-in; }
  35% { transform: scale(0.8); }
  35.1%, 100% { transform: scale(0); }
}
@keyframes la-book-check-rewrite {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  18.33%, 38.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-check-pop {
  0%, 57.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: scale(1.22) rotate(-6deg); animation-timing-function: ease-in-out; }
  73.33% { transform: scale(.94) rotate(2deg); animation-timing-function: ease-in-out; }
  81.67% { transform: scale(1.03); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-check .la-book-check__body, .la-book-check .la-book-check__fx-flap, .la-book-check .la-book-check__fx-flap-fold, .la-book-check .la-book-check__cut, .la-book-check .la-book-check__cover, .la-book-check .la-book-check__check, .la-book-check .la-book-check__tick { animation: none !important; } }
`

export function BookCheckIcon({ size = 24, animate, className, ...props }: BookCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-check-cut-${uid}`
  const coverId = `la-book-check-cover-${uid}`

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
      className={`la-book-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-check__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-check__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-check__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
          <g className="la-book-check__tick">
            <path className="la-book-check__check" pathLength={1} d="m9 9.5 2 2 4-4" />
          </g>
        </g>
        <g className="la-book-check__fx-flap">
          <g className="la-book-check__fx-flap-fold">
            <path className="la-book-check__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-check__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookCheckIcon
