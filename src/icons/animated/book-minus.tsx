import { useId, type SVGProps } from 'react'

export interface BookMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// A book taken away: the minus is pulled in to nothing as the cover swings open, and struck back across from its
// middle after the slam, overshooting.
const css = `
.la-book-minus__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-minus__cover, .la-book-minus__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-minus__fx-lid, .la-book-minus__fx-text { opacity: 0; }
.la-book-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-book-minus:hover .la-book-minus__body, .la-book-minus.la-on .la-book-minus__body { animation: la-book-minus-jolt 1.2s both; }
.la-book-minus:hover .la-book-minus__cover, .la-book-minus.la-on .la-book-minus__cover { animation: la-book-minus-swing 1.2s both; }
.la-book-minus:hover .la-book-minus__shade, .la-book-minus.la-on .la-book-minus__shade { animation: la-book-minus-swing 1.2s both; }
.la-book-minus:hover .la-book-minus__fx-lid, .la-book-minus.la-on .la-book-minus__fx-lid { animation: la-book-minus-show 1.2s linear both; }
.la-book-minus:hover .la-book-minus__fx-text, .la-book-minus.la-on .la-book-minus__fx-text { animation: la-book-minus-show 1.2s linear both; }
.la-book-minus:hover .la-book-minus__minus, .la-book-minus.la-on .la-book-minus__minus { animation: la-book-minus-strike 1.2s both; }
@keyframes la-book-minus-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  8.33% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26.67% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  32.5% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  46.67% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  53.33%, 100% { transform: none; }
}
@keyframes la-book-minus-show {
  0%, 1.67% { opacity: 0; }
  1.77%, 51.67% { opacity: 1; }
  51.77%, 100% { opacity: 0; }
}
@keyframes la-book-minus-jolt {
  0%, 0% { transform: none; }
  40.42% { transform: none; animation-timing-function: ease-out; }
  44.17% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-minus-strike {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  16.67%, 43.33% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { transform: scaleX(1.32); animation-timing-function: ease-in-out; }
  65.83% { transform: scaleX(.88); animation-timing-function: ease-in-out; }
  75.83% { transform: scaleX(1.05); animation-timing-function: ease-in-out; }
  85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-minus .la-book-minus__body, .la-book-minus .la-book-minus__cover, .la-book-minus .la-book-minus__shade, .la-book-minus .la-book-minus__fx-lid, .la-book-minus .la-book-minus__fx-text, .la-book-minus .la-book-minus__minus { animation: none !important; } }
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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-minus__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-minus__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-minus__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book-minus__cover">
          <path className="la-book-minus__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
          <path className="la-book-minus__minus" d="M9 10h6" />
        </g>
      </g>
    </svg>
  )
}

export default BookMinusIcon
