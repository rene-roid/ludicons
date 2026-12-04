import { useId, type SVGProps } from 'react'

export interface BookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
const css = `
.la-book__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book__cover, .la-book__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book__fx-lid, .la-book__fx-text { opacity: 0; }
.la-book:hover .la-book__body, .la-book.la-on .la-book__body { animation: la-book-jolt 1s both; }
.la-book:hover .la-book__cover, .la-book.la-on .la-book__cover { animation: la-book-swing 1s both; }
.la-book:hover .la-book__shade, .la-book.la-on .la-book__shade { animation: la-book-swing 1s both; }
.la-book:hover .la-book__fx-lid, .la-book.la-on .la-book__fx-lid { animation: la-book-show 1s linear both; }
.la-book:hover .la-book__fx-text, .la-book.la-on .la-book__fx-text { animation: la-book-show 1s linear both; }
@keyframes la-book-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  11% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  36% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  44% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  64% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}
@keyframes la-book-show {
  0%, 2% { opacity: 0; }
  2.1%, 70% { opacity: 1; }
  70.1%, 100% { opacity: 0; }
}
@keyframes la-book-jolt {
  0%, 0% { transform: none; }
  55.5% { transform: none; animation-timing-function: ease-out; }
  60% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  69% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  79% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book .la-book__body, .la-book .la-book__cover, .la-book .la-book__shade, .la-book .la-book__fx-lid, .la-book .la-book__fx-text { animation: none !important; } }
`

export function BookIcon({ size = 24, animate, className, ...props }: BookIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-shade-${uid}`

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
      className={`la-book${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book__cover">
          <path className="la-book__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
        </g>
      </g>
    </svg>
  )
}

export default BookIcon
