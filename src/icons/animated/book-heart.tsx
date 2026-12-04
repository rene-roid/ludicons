import type { SVGProps } from 'react'

export interface BookHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// A favourite: after the slam, the heart on the cover beats twice, lub-dub, and settles.
const css = `
.la-book-heart__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-heart__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-heart__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-heart__fx-lid, .la-book-heart__fx-foot { opacity: 0; }
.la-book-heart__heart { transform-box: fill-box; transform-origin: 50% 70%; }
.la-book-heart:hover .la-book-heart__body, .la-book-heart.la-on .la-book-heart__body { animation: la-book-heart-jolt 1.2s both; }
.la-book-heart:hover .la-book-heart__book, .la-book-heart.la-on .la-book-heart__book { animation: la-book-heart-zoom 1.2s both; }
.la-book-heart:hover .la-book-heart__cover, .la-book-heart.la-on .la-book-heart__cover { animation: la-book-heart-swing 1.2s both; }
.la-book-heart:hover .la-book-heart__fx-lid, .la-book-heart.la-on .la-book-heart__fx-lid { animation: la-book-heart-lid 1.2s linear both; }
.la-book-heart:hover .la-book-heart__fx-foot, .la-book-heart.la-on .la-book-heart__fx-foot { animation: la-book-heart-foot 1.2s linear both; }
.la-book-heart:hover .la-book-heart__heart, .la-book-heart.la-on .la-book-heart__heart { animation: la-book-heart-beat 1.2s both; }
@keyframes la-book-heart-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.17% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  39.67% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  53.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-heart-swing {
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
@keyframes la-book-heart-lid {
  0%, 1.42% { opacity: 0; }
  1.52%, 60.17% { opacity: 1; }
  60.27%, 100% { opacity: 0; }
}
@keyframes la-book-heart-foot {
  0%, 10.67% { opacity: 0; }
  10.77%, 49.58% { opacity: 1; }
  49.68%, 100% { opacity: 0; }
}
@keyframes la-book-heart-jolt {
  0%, 0% { transform: none; }
  52.08% { transform: none; animation-timing-function: ease-out; }
  55.25% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  60.92% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  67.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  73.67%, 100% { transform: none; }
}
@keyframes la-book-heart-beat {
  0%, 55.75% { transform: none; animation-timing-function: ease-in; }
  59.92% { transform: scale(.88, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.58% { transform: scale(1.28); animation-timing-function: ease-in-out; }
  73.25% { transform: scale(.95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.08% { transform: scale(1.17); animation-timing-function: ease-in-out; }
  87.42% { transform: scale(.97); animation-timing-function: ease-in-out; }
  94.08%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-heart .la-book-heart__body, .la-book-heart .la-book-heart__book, .la-book-heart .la-book-heart__cover, .la-book-heart .la-book-heart__fx-lid, .la-book-heart .la-book-heart__fx-foot, .la-book-heart .la-book-heart__heart { animation: none !important; } }
`

export function BookHeartIcon({ size = 24, animate, className, ...props }: BookHeartIconProps) {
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
      className={`la-book-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-heart__body">
        <g className="la-book-heart__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-heart__heart" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
          <g className="la-book-heart__cover">
            <path className="la-book-heart__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-heart__fx-foot" d="M6.5 17H4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookHeartIcon
