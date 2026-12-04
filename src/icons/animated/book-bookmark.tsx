import { useId, type SVGProps } from 'react'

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
.la-book-bookmark__cover, .la-book-bookmark__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-bookmark__fx-lid, .la-book-bookmark__fx-foot, .la-book-bookmark__fx-text { opacity: 0; }
.la-book-bookmark__ribbon { transform-box: view-box; transform-origin: 13px 2px; }
.la-book-bookmark:hover .la-book-bookmark__body, .la-book-bookmark.la-on .la-book-bookmark__body { animation: la-book-bookmark-jolt 1.2s both; }
.la-book-bookmark:hover .la-book-bookmark__book, .la-book-bookmark.la-on .la-book-bookmark__book { animation: la-book-bookmark-zoom 1.2s both; }
.la-book-bookmark:hover .la-book-bookmark__cover, .la-book-bookmark.la-on .la-book-bookmark__cover { animation: la-book-bookmark-swing 1.2s both; }
.la-book-bookmark:hover .la-book-bookmark__shade, .la-book-bookmark.la-on .la-book-bookmark__shade { animation: la-book-bookmark-swing 1.2s both; }
.la-book-bookmark:hover .la-book-bookmark__fx-lid, .la-book-bookmark.la-on .la-book-bookmark__fx-lid { animation: la-book-bookmark-lid 1.2s linear both; }
.la-book-bookmark:hover .la-book-bookmark__fx-foot, .la-book-bookmark.la-on .la-book-bookmark__fx-foot { animation: la-book-bookmark-foot 1.2s linear both; }
.la-book-bookmark:hover .la-book-bookmark__fx-text, .la-book-bookmark.la-on .la-book-bookmark__fx-text { animation: la-book-bookmark-text 1.2s linear both; }
.la-book-bookmark:hover .la-book-bookmark__ribbon, .la-book-bookmark.la-on .la-book-bookmark__ribbon { animation: la-book-bookmark-tug 1.2s both; }
@keyframes la-book-bookmark-zoom {
  0%, 12.5% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  28.08% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  60.67% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  74.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-bookmark-swing {
  0%, 12.5% { transform: none; animation-timing-function: ease-in-out; }
  20.33% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  31.67% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  42.25% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  46.5% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  50.75% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  55.67% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  63.5% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.42% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  77.67% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  83.33%, 100% { transform: none; }
}
@keyframes la-book-bookmark-lid {
  0%, 13.92% { opacity: 0; }
  14.02%, 82.67% { opacity: 1; }
  82.77%, 100% { opacity: 0; }
}
@keyframes la-book-bookmark-foot {
  0%, 23.83% { opacity: 0; }
  23.93%, 70.58% { opacity: 1; }
  70.68%, 100% { opacity: 0; }
}
@keyframes la-book-bookmark-text {
  0%, 21.67% { opacity: 0; }
  21.77%, 73.42% { opacity: 1; }
  73.52%, 100% { opacity: 0; }
}
@keyframes la-book-bookmark-jolt {
  0%, 0% { transform: none; }
  73.08% { transform: none; animation-timing-function: ease-out; }
  76.25% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  82.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  89.67% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  96.83%, 100% { transform: none; }
}
@keyframes la-book-bookmark-tug {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  14.17% { transform: scaleY(1.45); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.17% { transform: scaleY(.8); animation-timing-function: ease-in-out; }
  26.67% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  33.33% { transform: none; animation-timing-function: ease-in; }
  73.42% { transform: none; animation-timing-function: ease-out; }
  78.42% { transform: scaleY(.84); animation-timing-function: ease-in-out; }
  85.92% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  93.42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-bookmark .la-book-bookmark__body, .la-book-bookmark .la-book-bookmark__book, .la-book-bookmark .la-book-bookmark__cover, .la-book-bookmark .la-book-bookmark__shade, .la-book-bookmark .la-book-bookmark__fx-lid, .la-book-bookmark .la-book-bookmark__fx-foot, .la-book-bookmark .la-book-bookmark__fx-text, .la-book-bookmark .la-book-bookmark__ribbon { animation: none !important; } }
`

export function BookBookmarkIcon({ size = 24, animate, className, ...props }: BookBookmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-bookmark-shade-${uid}`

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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-20" y="-4" width="48" height="32">
          <rect x="-20" y="-4" width="48" height="32" fill="white" />
          <rect className="la-book-bookmark__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-bookmark__body">
        <g className="la-book-bookmark__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-bookmark__fx-text" d="M7.5 12.5h9M7.5 15h5" mask={`url(#${shadeId})`} />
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
