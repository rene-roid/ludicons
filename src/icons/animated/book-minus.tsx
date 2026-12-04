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
// A book taken away: the cover comes back blank, and after the slam the minus is struck across from its middle.
const css = `
.la-book-minus__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-minus__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-minus__cover, .la-book-minus__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-minus__fx-lid, .la-book-minus__fx-foot, .la-book-minus__fx-text { opacity: 0; }
.la-book-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-book-minus:hover .la-book-minus__body, .la-book-minus.la-on .la-book-minus__body { animation: la-book-minus-jolt 1.25s both; }
.la-book-minus:hover .la-book-minus__book, .la-book-minus.la-on .la-book-minus__book { animation: la-book-minus-zoom 1.25s both; }
.la-book-minus:hover .la-book-minus__cover, .la-book-minus.la-on .la-book-minus__cover { animation: la-book-minus-swing 1.25s both; }
.la-book-minus:hover .la-book-minus__shade, .la-book-minus.la-on .la-book-minus__shade { animation: la-book-minus-swing 1.25s both; }
.la-book-minus:hover .la-book-minus__fx-lid, .la-book-minus.la-on .la-book-minus__fx-lid { animation: la-book-minus-lid 1.25s linear both; }
.la-book-minus:hover .la-book-minus__fx-foot, .la-book-minus.la-on .la-book-minus__fx-foot { animation: la-book-minus-foot 1.25s linear both; }
.la-book-minus:hover .la-book-minus__fx-text, .la-book-minus.la-on .la-book-minus__fx-text { animation: la-book-minus-text 1.25s linear both; }
.la-book-minus:hover .la-book-minus__face, .la-book-minus.la-on .la-book-minus__face { animation: la-book-minus-face 1.25s linear both; }
.la-book-minus:hover .la-book-minus__minus, .la-book-minus.la-on .la-book-minus__minus { animation: la-book-minus-strike 1.25s both; }
@keyframes la-book-minus-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.96% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  46.24% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  59.84%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-minus-swing {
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
@keyframes la-book-minus-lid {
  0%, 1.36% { opacity: 0; }
  1.46%, 67.36% { opacity: 1; }
  67.46%, 100% { opacity: 0; }
}
@keyframes la-book-minus-foot {
  0%, 10.88% { opacity: 0; }
  10.98%, 55.76% { opacity: 1; }
  55.86%, 100% { opacity: 0; }
}
@keyframes la-book-minus-text {
  0%, 8.8% { opacity: 0; }
  8.9%, 58.48% { opacity: 1; }
  58.58%, 100% { opacity: 0; }
}
@keyframes la-book-minus-jolt {
  0%, 0% { transform: none; }
  58.16% { transform: none; animation-timing-function: ease-out; }
  61.2% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  67.36% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  74.08% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  80.96%, 100% { transform: none; }
}
@keyframes la-book-minus-face {
  0%, 18.24% { opacity: 1; }
  18.34%, 48.96% { opacity: 0; }
  49.06%, 100% { opacity: 1; }
}
@keyframes la-book-minus-strike {
  0%, 18.24% { transform: none; }
  18.34%, 60.08% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.08% { transform: scaleX(1.32); animation-timing-function: ease-in-out; }
  81.68% { transform: scaleX(.88); animation-timing-function: ease-in-out; }
  90.48% { transform: scaleX(1.05); animation-timing-function: ease-in-out; }
  97.68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-minus .la-book-minus__body, .la-book-minus .la-book-minus__book, .la-book-minus .la-book-minus__cover, .la-book-minus .la-book-minus__shade, .la-book-minus .la-book-minus__fx-lid, .la-book-minus .la-book-minus__fx-foot, .la-book-minus .la-book-minus__fx-text, .la-book-minus .la-book-minus__face, .la-book-minus .la-book-minus__minus { animation: none !important; } }
`

export function BookMinusIcon({ size = 24, animate, className, ...props }: BookMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-minus-shade-${uid}`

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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-20" y="-4" width="48" height="32">
          <rect x="-20" y="-4" width="48" height="32" fill="white" />
          <rect className="la-book-minus__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-minus__body">
        <g className="la-book-minus__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-minus__fx-text" d="M8 7h8M8 12h6" mask={`url(#${shadeId})`} />
          <g className="la-book-minus__cover">
            <path className="la-book-minus__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-minus__fx-foot" d="M6.5 17H4" />
            <g className="la-book-minus__face">
              <path className="la-book-minus__minus" d="M9 10h6" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookMinusIcon
