import { useId, type SVGProps } from 'react'

export interface BookBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// Opened at the bookmark: the ribbon is tugged down and let go, it snaps back up past rest and the cover swings
// open at the marked page, then slams shut and the ribbon jumps.
const css = `
.la-book-bookmark__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-bookmark__cover, .la-book-bookmark__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-bookmark__fx-lid, .la-book-bookmark__fx-text { opacity: 0; }
.la-book-bookmark__ribbon { transform-box: view-box; transform-origin: 13px 2px; }
.la-book-bookmark:hover .la-book-bookmark__body, .la-book-bookmark.la-on .la-book-bookmark__body { animation: la-book-bookmark-jolt 1.2s both; }
.la-book-bookmark:hover .la-book-bookmark__cover, .la-book-bookmark.la-on .la-book-bookmark__cover { animation: la-book-bookmark-swing 1.2s both; }
.la-book-bookmark:hover .la-book-bookmark__shade, .la-book-bookmark.la-on .la-book-bookmark__shade { animation: la-book-bookmark-swing 1.2s both; }
.la-book-bookmark:hover .la-book-bookmark__fx-lid, .la-book-bookmark.la-on .la-book-bookmark__fx-lid { animation: la-book-bookmark-show 1.2s linear both; }
.la-book-bookmark:hover .la-book-bookmark__fx-text, .la-book-bookmark.la-on .la-book-bookmark__fx-text { animation: la-book-bookmark-show 1.2s linear both; }
.la-book-bookmark:hover .la-book-bookmark__ribbon, .la-book-bookmark.la-on .la-book-bookmark__ribbon { animation: la-book-bookmark-tug 1.2s both; }
@keyframes la-book-bookmark-swing {
  0%, 0% { transform: none; }
  20.83% { transform: none; animation-timing-function: ease-in-out; }
  27.5% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  45% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  50.83% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.17% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  65% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  71.67%, 100% { transform: none; }
}
@keyframes la-book-bookmark-show {
  0%, 22.5% { opacity: 0; }
  22.6%, 70% { opacity: 1; }
  70.1%, 100% { opacity: 0; }
}
@keyframes la-book-bookmark-jolt {
  0%, 0% { transform: none; }
  58.75% { transform: none; animation-timing-function: ease-out; }
  62.5% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  70% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  78.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  86.67%, 100% { transform: none; }
}
@keyframes la-book-bookmark-tug {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  16.67%, 20% { transform: scaleY(1.45); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { transform: scaleY(.8); animation-timing-function: ease-in-out; }
  32.5% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  39.17% { transform: none; animation-timing-function: ease-in; }
  59.17% { transform: none; animation-timing-function: ease-out; }
  64.17% { transform: scaleY(.84); animation-timing-function: ease-in-out; }
  71.67% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  79.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-bookmark .la-book-bookmark__body, .la-book-bookmark .la-book-bookmark__cover, .la-book-bookmark .la-book-bookmark__shade, .la-book-bookmark .la-book-bookmark__fx-lid, .la-book-bookmark .la-book-bookmark__fx-text, .la-book-bookmark .la-book-bookmark__ribbon { animation: none !important; } }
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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-bookmark__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-bookmark__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-bookmark__fx-text" d="M7.5 12.5h9M7.5 15h5" mask={`url(#${shadeId})`} />
        <path className="la-book-bookmark__ribbon" d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" />
        <g className="la-book-bookmark__cover">
          <path className="la-book-bookmark__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
        </g>
      </g>
    </svg>
  )
}

export default BookBookmarkIcon
