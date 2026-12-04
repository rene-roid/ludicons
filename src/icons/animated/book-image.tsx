import { useId, type SVGProps } from 'react'

export interface BookImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// A pop-up picture: as the cover swings open the hill folds down flat and the sun ducks, and after the slam the
// hill springs up past its height and the sun pops back, both wobbling to rest.
const css = `
.la-book-image__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-image__cover, .la-book-image__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-image__fx-lid, .la-book-image__fx-text { opacity: 0; }
.la-book-image__hill { transform-box: view-box; transform-origin: 12px 17px; }
.la-book-image__sun { transform-box: fill-box; transform-origin: center; }
.la-book-image:hover .la-book-image__body, .la-book-image.la-on .la-book-image__body { animation: la-book-image-jolt 1.2s both; }
.la-book-image:hover .la-book-image__cover, .la-book-image.la-on .la-book-image__cover { animation: la-book-image-swing 1.2s both; }
.la-book-image:hover .la-book-image__shade, .la-book-image.la-on .la-book-image__shade { animation: la-book-image-swing 1.2s both; }
.la-book-image:hover .la-book-image__fx-lid, .la-book-image.la-on .la-book-image__fx-lid { animation: la-book-image-show 1.2s linear both; }
.la-book-image:hover .la-book-image__fx-text, .la-book-image.la-on .la-book-image__fx-text { animation: la-book-image-show 1.2s linear both; }
.la-book-image:hover .la-book-image__hill, .la-book-image.la-on .la-book-image__hill { animation: la-book-image-pop 1.2s both; }
.la-book-image:hover .la-book-image__sun, .la-book-image.la-on .la-book-image__sun { animation: la-book-image-sun 1.2s both; }
@keyframes la-book-image-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  8.33% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26.67% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  32.5% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  46.67% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  53.33%, 100% { transform: none; }
}
@keyframes la-book-image-show {
  0%, 1.67% { opacity: 0; }
  1.77%, 51.67% { opacity: 1; }
  51.77%, 100% { opacity: 0; }
}
@keyframes la-book-image-jolt {
  0%, 0% { transform: none; }
  40.42% { transform: none; animation-timing-function: ease-out; }
  44.17% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-image-pop {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  16.67%, 43.33% { transform: scaleY(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67% { transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  59.17% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  66.67% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  74.17%, 100% { transform: none; }
}
@keyframes la-book-image-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18.33%, 47.5% { transform: translateY(1.2px) scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { transform: translateY(-.8px) scale(1.3); animation-timing-function: ease-in-out; }
  63.33% { transform: scale(.9); animation-timing-function: ease-in-out; }
  70.83% { transform: scale(1.05); animation-timing-function: ease-in-out; }
  78.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-image .la-book-image__body, .la-book-image .la-book-image__cover, .la-book-image .la-book-image__shade, .la-book-image .la-book-image__fx-lid, .la-book-image .la-book-image__fx-text, .la-book-image .la-book-image__hill, .la-book-image .la-book-image__sun { animation: none !important; } }
`

export function BookImageIcon({ size = 24, animate, className, ...props }: BookImageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-image-shade-${uid}`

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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-image__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-image__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-image__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book-image__cover">
          <path className="la-book-image__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
          <path className="la-book-image__hill" d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
          <circle className="la-book-image__sun" cx="10" cy="8" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default BookImageIcon
