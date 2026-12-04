import { useId, type SVGProps } from 'react'

export interface BookExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// Alarm: right after the slam the ! crouches and leaps up stretched, then slams back down with a squash that jolts
// the book and bounces the dot.
const css = `
.la-book-exclamation-point__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-exclamation-point__cover, .la-book-exclamation-point__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-exclamation-point__fx-lid, .la-book-exclamation-point__fx-text { opacity: 0; }
.la-book-exclamation-point__stem { transform-box: view-box; transform-origin: 12px 9px; }
.la-book-exclamation-point__dot { transform-box: fill-box; transform-origin: center; }
.la-book-exclamation-point__shake { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-exclamation-point:hover .la-book-exclamation-point__body, .la-book-exclamation-point.la-on .la-book-exclamation-point__body { animation: la-book-exclamation-point-jolt 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__cover, .la-book-exclamation-point.la-on .la-book-exclamation-point__cover { animation: la-book-exclamation-point-swing 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__shade, .la-book-exclamation-point.la-on .la-book-exclamation-point__shade { animation: la-book-exclamation-point-swing 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-lid, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-lid { animation: la-book-exclamation-point-show 1.2s linear both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-text, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-text { animation: la-book-exclamation-point-show 1.2s linear both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__stem, .la-book-exclamation-point.la-on .la-book-exclamation-point__stem { animation: la-book-exclamation-point-leap 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__dot, .la-book-exclamation-point.la-on .la-book-exclamation-point__dot { animation: la-book-exclamation-point-hop 1.2s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__shake, .la-book-exclamation-point.la-on .la-book-exclamation-point__shake { animation: la-book-exclamation-point-shake 1.2s both; }
@keyframes la-book-exclamation-point-swing {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  8.33% { transform: skewY(-3deg) scaleX(0.93); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  26.67% { transform: skewY(-14deg) scaleX(0.15); animation-timing-function: ease-out; }
  32.5% { transform: skewY(-11deg) scaleX(0.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: skewY(2deg) scaleX(1.04); animation-timing-function: ease-out; }
  46.67% { transform: skewY(-1deg) scaleX(0.98); animation-timing-function: ease-in-out; }
  53.33%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-show {
  0%, 1.67% { opacity: 0; }
  1.77%, 51.67% { opacity: 1; }
  51.77%, 100% { opacity: 0; }
}
@keyframes la-book-exclamation-point-jolt {
  0%, 0% { transform: none; }
  40.42% { transform: none; animation-timing-function: ease-out; }
  44.17% { transform: rotate(2.2deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(0.5deg); animation-timing-function: ease-in-out; }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-leap {
  0%, 43.33% { transform: none; animation-timing-function: ease-in-out; }
  49.17% { transform: scaleY(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83%, 60.83% { transform: translateY(-1.1px) scaleY(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33% { transform: translateY(.6px) scaleY(.72); animation-timing-function: ease-out; }
  75.83% { transform: translateY(-.5px) scaleY(1.08); animation-timing-function: ease-in-out; }
  83.33% { transform: scaleY(.96); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-hop {
  0%, 68.33% { transform: none; animation-timing-function: ease-out; }
  74.17% { transform: translateY(-1px); animation-timing-function: ease-in; }
  80% { transform: none; animation-timing-function: ease-out; }
  84.17% { transform: translateY(-.4px); animation-timing-function: ease-in; }
  88.33%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-shake {
  0%, 67.5% { transform: none; animation-timing-function: ease-out; }
  70.83% { transform: rotate(-1.8deg); animation-timing-function: ease-in-out; }
  76.67% { transform: rotate(1.2deg); animation-timing-function: ease-in-out; }
  82.5% { transform: rotate(-.5deg); animation-timing-function: ease-in-out; }
  88.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-exclamation-point .la-book-exclamation-point__body, .la-book-exclamation-point .la-book-exclamation-point__cover, .la-book-exclamation-point .la-book-exclamation-point__shade, .la-book-exclamation-point .la-book-exclamation-point__fx-lid, .la-book-exclamation-point .la-book-exclamation-point__fx-text, .la-book-exclamation-point .la-book-exclamation-point__stem, .la-book-exclamation-point .la-book-exclamation-point__dot, .la-book-exclamation-point .la-book-exclamation-point__shake { animation: none !important; } }
`

export function BookExclamationPointIcon({ size = 24, animate, className, ...props }: BookExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-exclamation-point-shade-${uid}`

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
      <defs>
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-exclamation-point__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-exclamation-point__body">
        <g className="la-book-exclamation-point__shake">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        </g>
        <path className="la-book-exclamation-point__fx-text" d="M8 6.5h8M8 10h8M8 13.5h5" mask={`url(#${shadeId})`} />
        <g className="la-book-exclamation-point__cover">
          <path className="la-book-exclamation-point__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5" />
          <path className="la-book-exclamation-point__stem" d="M12 6v3" />
          <path className="la-book-exclamation-point__dot" d="M12 13h.01" />
        </g>
      </g>
    </svg>
  )
}

export default BookExclamationPointIcon
