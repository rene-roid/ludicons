import type { SVGProps } from 'react'

export interface BookBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// Opened at the bookmark: the ribbon is tugged down and let go, it snaps back up and the book opens at the marked
// page, then the cover slams shut and the ribbon jumps.
const css = `
.la-book-bookmark__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-bookmark__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-bookmark__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-bookmark__fx-lid, .la-book-bookmark__fx-foot { opacity: 0; }
.la-book-bookmark__ribbon { transform-box: view-box; transform-origin: 13px 2px; }
.la-book-bookmark:hover .la-book-bookmark__body, .la-book-bookmark.la-on .la-book-bookmark__body { animation: la-book-bookmark-jolt 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__book, .la-book-bookmark.la-on .la-book-bookmark__book { animation: la-book-bookmark-zoom 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__cover, .la-book-bookmark.la-on .la-book-bookmark__cover { animation: la-book-bookmark-swing 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__fx-lid, .la-book-bookmark.la-on .la-book-bookmark__fx-lid { animation: la-book-bookmark-lid 1.1s linear both; }
.la-book-bookmark:hover .la-book-bookmark__fx-foot, .la-book-bookmark.la-on .la-book-bookmark__fx-foot { animation: la-book-bookmark-foot 1.1s linear both; }
.la-book-bookmark:hover .la-book-bookmark__ribbon, .la-book-bookmark.la-on .la-book-bookmark__ribbon { animation: la-book-bookmark-tug 1.1s both; }
@keyframes la-book-bookmark-zoom {
  0%, 13.64% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  29.09% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  56.91% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  72.36%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-bookmark-swing {
  0%, 13.64% { transform: none; animation-timing-function: ease-in-out; }
  21.36% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  32.18% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  42.18% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  46.09% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  49.18% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  53.82% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  61.55% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.82% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  74.73% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  80.09%, 100% { transform: none; }
}
@keyframes la-book-bookmark-lid {
  0%, 15.18% { opacity: 0; }
  15.28%, 79.27% { opacity: 1; }
  79.37%, 100% { opacity: 0; }
}
@keyframes la-book-bookmark-foot {
  0%, 25.27% { opacity: 0; }
  25.37%, 67.73% { opacity: 1; }
  67.83%, 100% { opacity: 0; }
}
@keyframes la-book-bookmark-jolt {
  0%, 0% { transform: none; }
  70.45% { transform: none; animation-timing-function: ease-out; }
  73.91% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  80.09% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  87.09% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-book-bookmark-tug {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  15.45% { transform: scaleY(1.45); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.91% { transform: scaleY(.8); animation-timing-function: ease-in-out; }
  29.09% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  36.36% { transform: none; animation-timing-function: ease-in; }
  70.82% { transform: none; animation-timing-function: ease-out; }
  76.27% { transform: scaleY(.84); animation-timing-function: ease-in-out; }
  84.45% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  92.64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-bookmark .la-book-bookmark__body, .la-book-bookmark .la-book-bookmark__book, .la-book-bookmark .la-book-bookmark__cover, .la-book-bookmark .la-book-bookmark__fx-lid, .la-book-bookmark .la-book-bookmark__fx-foot, .la-book-bookmark .la-book-bookmark__ribbon { animation: none !important; } }
`

export function BookBookmarkIcon({ size = 24, animate, className, ...props }: BookBookmarkIconProps) {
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
      <g className="la-book-bookmark__body">
        <g className="la-book-bookmark__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-bookmark__ribbon" d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" />
          <g className="la-book-bookmark__cover">
            <path className="la-book-bookmark__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-bookmark__fx-foot" d="M6.5 17H4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookBookmarkIcon
