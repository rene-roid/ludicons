import type { SVGProps } from 'react'

export interface BookImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// A pop-up picture: the picture stays on the page while the book is open; the slam presses it flat, and then the
// hill springs up past its height and the sun pops out, both wobbling to rest.
const css = `
.la-book-image__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-image__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-image__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-image__fx-lid, .la-book-image__fx-foot { opacity: 0; }
.la-book-image__hill { transform-box: view-box; transform-origin: 12px 17px; }
.la-book-image__sun { transform-box: fill-box; transform-origin: center; }
.la-book-image:hover .la-book-image__body, .la-book-image.la-on .la-book-image__body { animation: la-book-image-jolt 1.2s both; }
.la-book-image:hover .la-book-image__book, .la-book-image.la-on .la-book-image__book { animation: la-book-image-zoom 1.2s both; }
.la-book-image:hover .la-book-image__cover, .la-book-image.la-on .la-book-image__cover { animation: la-book-image-swing 1.2s both; }
.la-book-image:hover .la-book-image__fx-lid, .la-book-image.la-on .la-book-image__fx-lid { animation: la-book-image-lid 1.2s linear both; }
.la-book-image:hover .la-book-image__fx-foot, .la-book-image.la-on .la-book-image__fx-foot { animation: la-book-image-foot 1.2s linear both; }
.la-book-image:hover .la-book-image__hill, .la-book-image.la-on .la-book-image__hill { animation: la-book-image-pop 1.2s both; }
.la-book-image:hover .la-book-image__sun, .la-book-image.la-on .la-book-image__sun { animation: la-book-image-sun 1.2s both; }
@keyframes la-book-image-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.17% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  39.67% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  53.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-image-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  7.08% { transform: skewY(-5deg) scaleX(0.88); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  17% { transform: skewY(-6deg) scaleX(0.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  26.17% { transform: skewY(2.5deg) scaleX(-1.03); animation-timing-function: ease-in-out; }
  29.75% { transform: skewY(-1deg) scaleX(-0.99); animation-timing-function: ease-in-out; }
  32.58% { transform: scaleX(-1); animation-timing-function: ease-in-out; }
  36.83% { transform: skewY(6deg) scaleX(-0.86); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  43.92% { transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.42% { transform: skewY(-2.5deg) scaleX(1.04); animation-timing-function: ease-out; }
  56% { transform: skewY(1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  60.92%, 100% { transform: none; }
}
@keyframes la-book-image-lid {
  0%, 1.42% { opacity: 0; }
  1.52%, 60.17% { opacity: 1; }
  60.27%, 100% { opacity: 0; }
}
@keyframes la-book-image-foot {
  0%, 10.67% { opacity: 0; }
  10.77%, 49.58% { opacity: 1; }
  49.68%, 100% { opacity: 0; }
}
@keyframes la-book-image-jolt {
  0%, 0% { transform: none; }
  52.08% { transform: none; animation-timing-function: ease-out; }
  55.25% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  60.92% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  67.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  73.67%, 100% { transform: none; }
}
@keyframes la-book-image-pop {
  0%, 49.92% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.92% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.92% { transform: scaleY(1.35); animation-timing-function: ease-in-out; }
  72.42% { transform: scaleY(.88); animation-timing-function: ease-in-out; }
  79.92% { transform: scaleY(1.06); animation-timing-function: ease-in-out; }
  87.42%, 100% { transform: none; }
}
@keyframes la-book-image-sun {
  0%, 49.92% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.92%, 59.92% { transform: translateY(1.2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.08% { transform: translateY(-.8px) scale(1.3); animation-timing-function: ease-in-out; }
  76.58% { transform: scale(.9); animation-timing-function: ease-in-out; }
  84.08% { transform: scale(1.05); animation-timing-function: ease-in-out; }
  90.75%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-image .la-book-image__body, .la-book-image .la-book-image__book, .la-book-image .la-book-image__cover, .la-book-image .la-book-image__fx-lid, .la-book-image .la-book-image__fx-foot, .la-book-image .la-book-image__hill, .la-book-image .la-book-image__sun { animation: none !important; } }
`

export function BookImageIcon({ size = 24, animate, className, ...props }: BookImageIconProps) {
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
      <g className="la-book-image__body">
        <g className="la-book-image__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-image__hill" d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
          <circle className="la-book-image__sun" cx="10" cy="8" r="2" />
          <g className="la-book-image__cover">
            <path className="la-book-image__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-image__fx-foot" d="M6.5 17H4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookImageIcon
