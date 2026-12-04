import { useId, type SVGProps } from 'react'

export interface BookMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// A book taken away: the minus sits on the first page and is covered by the cover as it swings back; after the slam
// it is struck across the cover from its middle.
const css = `
.la-book-minus__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-minus__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-minus__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-minus__fx-lid, .la-book-minus__fx-foot { opacity: 0; }
.la-book-minus__fx-wipe { transform-box: view-box; transform-origin: 4px 12px; opacity: 0; }
.la-book-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-book-minus:hover .la-book-minus__body, .la-book-minus.la-on .la-book-minus__body { animation: la-book-minus-jolt 1.2s both; }
.la-book-minus:hover .la-book-minus__book, .la-book-minus.la-on .la-book-minus__book { animation: la-book-minus-zoom 1.2s both; }
.la-book-minus:hover .la-book-minus__cover, .la-book-minus.la-on .la-book-minus__cover { animation: la-book-minus-swing 1.2s both; }
.la-book-minus:hover .la-book-minus__fx-lid, .la-book-minus.la-on .la-book-minus__fx-lid { animation: la-book-minus-lid 1.2s linear both; }
.la-book-minus:hover .la-book-minus__fx-foot, .la-book-minus.la-on .la-book-minus__fx-foot { animation: la-book-minus-foot 1.2s linear both; }
.la-book-minus:hover .la-book-minus__fx-wipe, .la-book-minus.la-on .la-book-minus__fx-wipe { animation: la-book-minus-wipe 1.2s both; }
.la-book-minus:hover .la-book-minus__minus, .la-book-minus.la-on .la-book-minus__minus { animation: la-book-minus-strike 1.2s both; }
@keyframes la-book-minus-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.17% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  39.67% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  53.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-minus-swing {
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
@keyframes la-book-minus-lid {
  0%, 1.42% { opacity: 0; }
  1.52%, 60.17% { opacity: 1; }
  60.27%, 100% { opacity: 0; }
}
@keyframes la-book-minus-foot {
  0%, 10.67% { opacity: 0; }
  10.77%, 49.58% { opacity: 1; }
  49.68%, 100% { opacity: 0; }
}
@keyframes la-book-minus-jolt {
  0%, 0% { transform: none; }
  52.08% { transform: none; animation-timing-function: ease-out; }
  55.25% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  60.92% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  67.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  73.67%, 100% { transform: none; }
}
@keyframes la-book-minus-wipe {
  0%, 43.92% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.42%, 54.08% { opacity: 1; transform: skewY(-2.5deg) scaleX(1.04); }
  54.18%, 100% { opacity: 0; transform: none; }
}
@keyframes la-book-minus-strike {
  0%, 52.42% { transform: none; }
  52.52%, 54.08% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.58% { transform: scaleX(1.32); animation-timing-function: ease-in-out; }
  76.58% { transform: scaleX(.88); animation-timing-function: ease-in-out; }
  85.75% { transform: scaleX(1.05); animation-timing-function: ease-in-out; }
  93.25%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-minus .la-book-minus__body, .la-book-minus .la-book-minus__book, .la-book-minus .la-book-minus__cover, .la-book-minus .la-book-minus__fx-lid, .la-book-minus .la-book-minus__fx-foot, .la-book-minus .la-book-minus__fx-wipe, .la-book-minus .la-book-minus__minus { animation: none !important; } }
`

export function BookMinusIcon({ size = 24, animate, className, ...props }: BookMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wipeId = `la-book-minus-wipe-${uid}`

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
      className={`la-book-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={wipeId} maskUnits="userSpaceOnUse" x="-20" y="-4" width="48" height="32">
          <rect x="-20" y="-4" width="48" height="32" fill="white" />
          <rect className="la-book-minus__fx-wipe" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-minus__body">
        <g className="la-book-minus__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <g mask={`url(#${wipeId})`}>
            <path className="la-book-minus__minus" d="M9 10h6" />
          </g>
          <g className="la-book-minus__cover">
            <path className="la-book-minus__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-minus__fx-foot" d="M6.5 17H4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookMinusIcon
