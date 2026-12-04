import { useId, type SVGProps } from 'react'

export interface BookBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Opened at the bookmark: the ribbon is tugged down and let go, it snaps back up past its rest and the book
// flips open at the marked page (the corner peels up), then slaps shut.
const css = `
.la-book-bookmark__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-bookmark__fx-flap { opacity: 0; }
.la-book-bookmark__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-bookmark__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-bookmark__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-bookmark__ribbon { transform-box: view-box; transform-origin: 13px 2px; }
.la-book-bookmark:hover .la-book-bookmark__body, .la-book-bookmark.la-on .la-book-bookmark__body { animation: la-book-bookmark-tip 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__fx-flap, .la-book-bookmark.la-on .la-book-bookmark__fx-flap { animation: la-book-bookmark-show 1.1s linear both; }
.la-book-bookmark:hover .la-book-bookmark__fx-flap-fold, .la-book-bookmark.la-on .la-book-bookmark__fx-flap-fold { animation: la-book-bookmark-flap 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__cut, .la-book-bookmark.la-on .la-book-bookmark__cut { animation: la-book-bookmark-cut 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__cover, .la-book-bookmark.la-on .la-book-bookmark__cover { animation: la-book-bookmark-cover 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__ribbon, .la-book-bookmark.la-on .la-book-bookmark__ribbon { animation: la-book-bookmark-tug 1.1s both; }
@keyframes la-book-bookmark-tip {
  0% { transform: none; }
  27.27% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  41.82% { transform: rotate(-3deg); }
  58.18% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.55% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  73.64% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  83.64% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  94.55%, 100% { transform: none; }
}
@keyframes la-book-bookmark-show {
  0%, 27.27% { opacity: 0; }
  27.37%, 63.64% { opacity: 1; }
  63.74%, 100% { opacity: 0; }
}
@keyframes la-book-bookmark-flap {
  0%, 27.27% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  41.82% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  50.91% { transform: scale(0.8); stroke-width: 2.5px; animation-timing-function: ease-in-out; }
  58.18% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  63.64%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-bookmark-cut {
  0%, 27.27% { transform: none; }
  27.37% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  41.82% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  50.91% { transform: translateX(-5.6px); animation-timing-function: ease-in-out; }
  58.18% { transform: translateX(-7px); animation-timing-function: ease-in; }
  63.64% { transform: translateX(-5.6px); }
  63.74%, 100% { transform: none; }
}
@keyframes la-book-bookmark-cover {
  0%, 27.27% { transform: scale(0); }
  27.37% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  41.82% { transform: none; animation-timing-function: ease-in-out; }
  50.91% { transform: scale(0.8); animation-timing-function: ease-in-out; }
  58.18% { transform: none; animation-timing-function: ease-in; }
  63.64% { transform: scale(0.8); }
  63.74%, 100% { transform: scale(0); }
}
@keyframes la-book-bookmark-tug {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  19.09%, 22.73% { transform: scaleY(1.45); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.09% { transform: scaleY(.8); animation-timing-function: ease-in-out; }
  38.18% { transform: scaleY(1.1); animation-timing-function: ease-in-out; }
  46.36% { transform: scaleY(.96); animation-timing-function: ease-in-out; }
  54.55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-bookmark .la-book-bookmark__body, .la-book-bookmark .la-book-bookmark__fx-flap, .la-book-bookmark .la-book-bookmark__fx-flap-fold, .la-book-bookmark .la-book-bookmark__cut, .la-book-bookmark .la-book-bookmark__cover, .la-book-bookmark .la-book-bookmark__ribbon { animation: none !important; } }
`

export function BookBookmarkIcon({ size = 24, animate, className, ...props }: BookBookmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-bookmark-cut-${uid}`
  const coverId = `la-book-bookmark-cover-${uid}`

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
      className={`la-book-bookmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-bookmark__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-bookmark__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-bookmark__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
  <path className="la-book-bookmark__ribbon" d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" />
        </g>
        <g className="la-book-bookmark__fx-flap">
          <g className="la-book-bookmark__fx-flap-fold">
            <path className="la-book-bookmark__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-bookmark__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookBookmarkIcon
