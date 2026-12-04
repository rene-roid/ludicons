import { useId, type SVGProps } from 'react'

export interface BookExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Alarm while reading: the pages are flicking when the ! crouches and leaps up stretched, the startled corner
// slaps shut, and the ! slams back down with a squash that jolts the book and bounces the dot.
const css = `
.la-book-exclamation-point__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-exclamation-point__fx-flap { opacity: 0; }
.la-book-exclamation-point__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-exclamation-point__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-exclamation-point__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-exclamation-point__stem { transform-box: view-box; transform-origin: 12px 9px; }
.la-book-exclamation-point__dot { transform-box: fill-box; transform-origin: center; }
.la-book-exclamation-point:hover .la-book-exclamation-point__body, .la-book-exclamation-point.la-on .la-book-exclamation-point__body { animation: la-book-exclamation-point-tip 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-flap, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-flap { animation: la-book-exclamation-point-show 1.15s linear both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-flap-fold, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-flap-fold { animation: la-book-exclamation-point-flap 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__cut, .la-book-exclamation-point.la-on .la-book-exclamation-point__cut { animation: la-book-exclamation-point-cut 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__cover, .la-book-exclamation-point.la-on .la-book-exclamation-point__cover { animation: la-book-exclamation-point-cover 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__stem, .la-book-exclamation-point.la-on .la-book-exclamation-point__stem { animation: la-book-exclamation-point-leap 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__dot, .la-book-exclamation-point.la-on .la-book-exclamation-point__dot { animation: la-book-exclamation-point-hop 1.15s both; }
@keyframes la-book-exclamation-point-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  17.39% { transform: rotate(-3deg); }
  30% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.65% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  43.48% { transform: rotate(-1deg); animation-timing-function: ease-in; }
  52.17% { transform: rotate(1.6deg); animation-timing-function: ease-out; }
  60% { transform: rotate(-0.8deg); animation-timing-function: ease-in-out; }
  68.7% { transform: rotate(0.3deg); animation-timing-function: ease-in-out; }
  77.39%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-show {
  0%, 2.61% { opacity: 0; }
  2.71%, 34.78% { opacity: 1; }
  34.88%, 100% { opacity: 0; }
}
@keyframes la-book-exclamation-point-flap {
  0%, 2.61% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  17.39% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  24.35% { transform: scale(0.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  30% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.78%, 100% { transform: scale(0.8); stroke-width: 2.5px; }
}
@keyframes la-book-exclamation-point-cut {
  0%, 2.61% { transform: none; }
  2.71% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  17.39% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  24.35% { transform: translateX(-5.25px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.78% { transform: translateX(-5.6px); }
  34.88%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-cover {
  0%, 2.61% { transform: scale(0); }
  2.71% { transform: scale(0.62); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  17.39% { transform: none; animation-timing-function: ease-in-out; }
  24.35% { transform: scale(0.75); animation-timing-function: ease-in-out; }
  30% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.78% { transform: scale(0.8); }
  34.88%, 100% { transform: scale(0); }
}
@keyframes la-book-exclamation-point-leap {
  0%, 24.35% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: scaleY(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39%, 43.48% { transform: translateY(-1.1px) scaleY(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.17% { transform: translateY(.6px) scaleY(.72); animation-timing-function: ease-out; }
  60% { transform: translateY(-.5px) scaleY(1.08); animation-timing-function: ease-in-out; }
  67.83% { transform: scaleY(.96); animation-timing-function: ease-in-out; }
  74.78%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-hop {
  0%, 52.17% { transform: none; animation-timing-function: ease-out; }
  58.26% { transform: translateY(-1px); animation-timing-function: ease-in; }
  64.35% { transform: none; animation-timing-function: ease-out; }
  68.7% { transform: translateY(-.4px); animation-timing-function: ease-in; }
  73.04%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-exclamation-point .la-book-exclamation-point__body, .la-book-exclamation-point .la-book-exclamation-point__fx-flap, .la-book-exclamation-point .la-book-exclamation-point__fx-flap-fold, .la-book-exclamation-point .la-book-exclamation-point__cut, .la-book-exclamation-point .la-book-exclamation-point__cover, .la-book-exclamation-point .la-book-exclamation-point__stem, .la-book-exclamation-point .la-book-exclamation-point__dot { animation: none !important; } }
`

export function BookExclamationPointIcon({ size = 24, animate, className, ...props }: BookExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-exclamation-point-cut-${uid}`
  const coverId = `la-book-exclamation-point-cover-${uid}`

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
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-exclamation-point__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-exclamation-point__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-exclamation-point__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
  <path className="la-book-exclamation-point__stem" d="M12 6v3" />
  <path className="la-book-exclamation-point__dot" d="M12 13h.01" />
        </g>
        <g className="la-book-exclamation-point__fx-flap">
          <g className="la-book-exclamation-point__fx-flap-fold">
            <path className="la-book-exclamation-point__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-exclamation-point__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookExclamationPointIcon
