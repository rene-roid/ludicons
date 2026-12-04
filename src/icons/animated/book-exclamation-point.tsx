import type { SVGProps } from 'react'

export interface BookExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened (shared by the closed books): the book pulls back to make room while its front cover swings all the way
// over the spine to the left, like book-open's page turn, showing the first page; then the cover swings back,
// the book comes forward again and the cover slams shut with a jolt. The cover is a stand-in for the parts of
// Lucide's outline that belong to it; a mask moving with it uncovers the page's lines.
// Alarm: right after the slam the ! crouches and leaps up stretched, then slams back down with a squash that
// bounces the dot.
const css = `
.la-book-exclamation-point__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-exclamation-point__book { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-exclamation-point__cover { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-exclamation-point__fx-lid, .la-book-exclamation-point__fx-foot { opacity: 0; }
.la-book-exclamation-point__stem { transform-box: view-box; transform-origin: 12px 9px; }
.la-book-exclamation-point__dot { transform-box: fill-box; transform-origin: center; }
.la-book-exclamation-point:hover .la-book-exclamation-point__body, .la-book-exclamation-point.la-on .la-book-exclamation-point__body { animation: la-book-exclamation-point-jolt 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__book, .la-book-exclamation-point.la-on .la-book-exclamation-point__book { animation: la-book-exclamation-point-zoom 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__cover, .la-book-exclamation-point.la-on .la-book-exclamation-point__cover { animation: la-book-exclamation-point-swing 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-lid, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-lid { animation: la-book-exclamation-point-lid 1.2s linear both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-foot, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-foot { animation: la-book-exclamation-point-foot 1.2s linear both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__stem, .la-book-exclamation-point.la-on .la-book-exclamation-point__stem { animation: la-book-exclamation-point-leap 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__dot, .la-book-exclamation-point.la-on .la-book-exclamation-point__dot { animation: la-book-exclamation-point-hop 1.2s both; }
@keyframes la-book-exclamation-point-zoom {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  14.17% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; }
  39.67% { transform: translateX(8px) scale(0.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  53.83%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-exclamation-point-swing {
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
@keyframes la-book-exclamation-point-lid {
  0%, 1.42% { opacity: 0; }
  1.52%, 60.17% { opacity: 1; }
  60.27%, 100% { opacity: 0; }
}
@keyframes la-book-exclamation-point-foot {
  0%, 10.67% { opacity: 0; }
  10.77%, 49.58% { opacity: 1; }
  49.68%, 100% { opacity: 0; }
}
@keyframes la-book-exclamation-point-jolt {
  0%, 0% { transform: none; }
  52.08% { transform: none; animation-timing-function: ease-out; }
  55.25% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  60.92% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  67.33% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  73.67%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-leap {
  0%, 54.08% { transform: none; animation-timing-function: ease-in-out; }
  59.08% { transform: scaleY(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.75%, 69.92% { transform: translateY(-1.1px) scaleY(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.58% { transform: translateY(.6px) scaleY(.72); animation-timing-function: ease-out; }
  83.25% { transform: translateY(-.5px) scaleY(1.08); animation-timing-function: ease-in-out; }
  89.08% { transform: scaleY(.96); animation-timing-function: ease-in-out; }
  94.08%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-hop {
  0%, 76.58% { transform: none; animation-timing-function: ease-out; }
  81.58% { transform: translateY(-1px); animation-timing-function: ease-in; }
  86.58% { transform: none; animation-timing-function: ease-out; }
  89.92% { transform: translateY(-.4px); animation-timing-function: ease-in; }
  93.25%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-exclamation-point .la-book-exclamation-point__body, .la-book-exclamation-point .la-book-exclamation-point__book, .la-book-exclamation-point .la-book-exclamation-point__cover, .la-book-exclamation-point .la-book-exclamation-point__fx-lid, .la-book-exclamation-point .la-book-exclamation-point__fx-foot, .la-book-exclamation-point .la-book-exclamation-point__stem, .la-book-exclamation-point .la-book-exclamation-point__dot { animation: none !important; } }
`

export function BookExclamationPointIcon({ size = 24, animate, className, ...props }: BookExclamationPointIconProps) {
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
      className={`la-book-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-exclamation-point__body">
        <g className="la-book-exclamation-point__book">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-exclamation-point__stem" d="M12 6v3" />
          <path className="la-book-exclamation-point__dot" d="M12 13h.01" />
          <g className="la-book-exclamation-point__cover">
            <path className="la-book-exclamation-point__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
            <path className="la-book-exclamation-point__fx-foot" d="M6.5 17H4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookExclamationPointIcon
