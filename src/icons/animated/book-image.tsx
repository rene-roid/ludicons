import { useId, type SVGProps } from 'react'

export interface BookImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// A pop-up picture: the cover comes back with the picture folded flat, and after the slam the hill springs up past
// its height and the sun pops out, both wobbling to rest.
const css = `
.la-book-image__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-image__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-image__cover, .la-book-image__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-image__fx-lid, .la-book-image__fx-foot, .la-book-image__fx-text { opacity: 0; }
.la-book-image__hill { transform-box: view-box; transform-origin: 12px 17px; }
.la-book-image__sun { transform-box: fill-box; transform-origin: center; }
.la-book-image:hover .la-book-image__body, .la-book-image.la-on .la-book-image__body { animation: la-book-image-jolt 1.25s both; }
.la-book-image:hover .la-book-image__book, .la-book-image.la-on .la-book-image__book { animation: la-book-image-zoom 1.25s both; }
.la-book-image:hover .la-book-image__cover, .la-book-image.la-on .la-book-image__cover { animation: la-book-image-swing 1.25s both; }
.la-book-image:hover .la-book-image__shade, .la-book-image.la-on .la-book-image__shade { animation: la-book-image-swing 1.25s both; }
.la-book-image:hover .la-book-image__fx-lid, .la-book-image.la-on .la-book-image__fx-lid { animation: la-book-image-lid 1.25s linear both; }
.la-book-image:hover .la-book-image__fx-foot, .la-book-image.la-on .la-book-image__fx-foot { animation: la-book-image-foot 1.25s linear both; }
.la-book-image:hover .la-book-image__fx-text, .la-book-image.la-on .la-book-image__fx-text { animation: la-book-image-text 1.25s linear both; }
.la-book-image:hover .la-book-image__face, .la-book-image.la-on .la-book-image__face { animation: la-book-image-face 1.25s linear both; }
.la-book-image:hover .la-book-image__hill, .la-book-image.la-on .la-book-image__hill { animation: la-book-image-pop 1.25s both; }
.la-book-image:hover .la-book-image__sun, .la-book-image.la-on .la-book-image__sun { animation: la-book-image-sun 1.25s both; }
@keyframes la-book-image-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.96% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  46.24% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  59.84%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-image-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  7.52% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  18.4% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  28.56% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  32.64% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  36.72% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  41.44% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  48.96% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.48% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  62.56% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  68%, 100% { transform: none; }
}
@keyframes la-book-image-lid {
  0%, 1.36% { opacity: 0; }
  1.46%, 67.36% { opacity: 1; }
  67.46%, 100% { opacity: 0; }
}
@keyframes la-book-image-foot {
  0%, 10.88% { opacity: 0; }
  10.98%, 55.76% { opacity: 1; }
  55.86%, 100% { opacity: 0; }
}
@keyframes la-book-image-text {
  0%, 8.8% { opacity: 0; }
  8.9%, 58.48% { opacity: 1; }
  58.58%, 100% { opacity: 0; }
}
@keyframes la-book-image-jolt {
  0%, 0% { transform: none; }
  58.16% { transform: none; animation-timing-function: ease-out; }
  61.2% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  67.36% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  74.08% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  80.96%, 100% { transform: none; }
}
@keyframes la-book-image-face {
  0%, 18.24% { opacity: 1; }
  18.34%, 48.96% { opacity: 0; }
  49.06%, 100% { opacity: 1; }
}
@keyframes la-book-image-pop {
  0%, 18.24% { transform: none; }
  18.34%, 60.08% { transform: scaleY(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.88% { transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  76.08% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  83.28% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  90.48%, 100% { transform: none; }
}
@keyframes la-book-image-sun {
  0%, 18.24% { transform: none; }
  18.34%, 64.88% { transform: translateY(1.2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.68% { transform: translateY(-.8px) scale(1.3); animation-timing-function: ease-in-out; }
  80.88% { transform: scale(.9); animation-timing-function: ease-in-out; }
  88.08% { transform: scale(1.05); animation-timing-function: ease-in-out; }
  94.48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-image .la-book-image__body, .la-book-image .la-book-image__book, .la-book-image .la-book-image__cover, .la-book-image .la-book-image__shade, .la-book-image .la-book-image__fx-lid, .la-book-image .la-book-image__fx-foot, .la-book-image .la-book-image__fx-text, .la-book-image .la-book-image__face, .la-book-image .la-book-image__hill, .la-book-image .la-book-image__sun { animation: none !important; } }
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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-20" y="-4" width="48" height="32">
          <rect x="-20" y="-4" width="48" height="32" fill="white" />
          <rect className="la-book-image__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-image__body">
        <g className="la-book-image__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-image__fx-text" d="M8 7h8M8 12h6" mask={`url(#${shadeId})`} />
          <g className="la-book-image__cover">
            <path className="la-book-image__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-image__fx-foot" d="M6.5 17H4" />
            <g className="la-book-image__face">
              <path className="la-book-image__hill" d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
              <circle className="la-book-image__sun" cx="10" cy="8" r="2" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookImageIcon
