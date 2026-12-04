import { useId, type SVGProps } from 'react'

export interface BookLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through (shared by the closed books): a thumb peels the cover's bottom-right corner up as the book
// tips toward it, the corner flutters as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight)
// while a mask cuts the corner off along the same fold line (cut line x + y = 39 − (2 + F)s), on the same stops.
// Locked: someone tries to open it, twice; the corner only lifts a crack before the padlock yanks it shut, the
// shackle snapping taut and the lock clanking about on it, and the book shakes its head.
const css = `
.la-book-lock__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-lock__fx-flap { opacity: 0; }
.la-book-lock__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book-lock__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book-lock__cover { transform-box: view-box; transform-origin: 20px 17px; transform: scale(0); }
.la-book-lock__padlock { transform-box: view-box; transform-origin: 16px 4px; }
.la-book-lock__shackle { transform-box: fill-box; transform-origin: center; }
.la-book-lock:hover .la-book-lock__body, .la-book-lock.la-on .la-book-lock__body { animation: la-book-lock-tip 1.05s both; }
.la-book-lock:hover .la-book-lock__fx-flap, .la-book-lock.la-on .la-book-lock__fx-flap { animation: la-book-lock-show 1.05s linear both; }
.la-book-lock:hover .la-book-lock__fx-flap-fold, .la-book-lock.la-on .la-book-lock__fx-flap-fold { animation: la-book-lock-flap 1.05s both; }
.la-book-lock:hover .la-book-lock__cut, .la-book-lock.la-on .la-book-lock__cut { animation: la-book-lock-cut 1.05s both; }
.la-book-lock:hover .la-book-lock__cover, .la-book-lock.la-on .la-book-lock__cover { animation: la-book-lock-cover 1.05s both; }
.la-book-lock:hover .la-book-lock__padlock, .la-book-lock.la-on .la-book-lock__padlock { animation: la-book-lock-rattle 1.05s both; }
.la-book-lock:hover .la-book-lock__shackle, .la-book-lock.la-on .la-book-lock__shackle { animation: la-book-lock-yank 1.05s both; }
@keyframes la-book-lock-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.19% { transform: rotate(-2.2deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.86% { transform: rotate(0.6deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  35.24% { transform: rotate(-2.6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.9% { transform: rotate(0.8deg); animation-timing-function: ease-in-out; }
  49.52% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  57.14% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  64.76% { transform: rotate(-1.4deg); animation-timing-function: ease-in-out; }
  72.38% { transform: rotate(0.8deg); animation-timing-function: ease-in-out; }
  80.95% { transform: rotate(-0.3deg); animation-timing-function: ease-in-out; }
  89.52%, 100% { transform: none; }
}
@keyframes la-book-lock-show {
  0%, 5.71% { opacity: 0; }
  5.81%, 44.76% { opacity: 1; }
  44.86%, 100% { opacity: 0; }
}
@keyframes la-book-lock-flap {
  0%, 5.71% { transform: scale(0.3); stroke-width: 6.67px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.19% { transform: scale(0.62); stroke-width: 3.23px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.86% { transform: scale(0.32); stroke-width: 6.25px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  35.24% { transform: scale(0.66); stroke-width: 3.03px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.9% { transform: scale(0.3); stroke-width: 6.67px; }
  44.76%, 100% { transform: scale(0.3); stroke-width: 6.67px; }
}
@keyframes la-book-lock-cut {
  0%, 5.71% { transform: none; }
  5.81% { transform: translateX(-2.1px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.19% { transform: translateX(-4.34px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.86% { transform: translateX(-2.24px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  35.24% { transform: translateX(-4.62px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.9% { transform: translateX(-2.1px); }
  44.76% { transform: translateX(-2.1px); }
  44.86%, 100% { transform: none; }
}
@keyframes la-book-lock-cover {
  0%, 5.71% { transform: scale(0); }
  5.81% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  16.19% { transform: scale(0.62); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.86% { transform: scale(0.32); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  35.24% { transform: scale(0.66); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.9% { transform: scale(0.3); }
  44.76% { transform: scale(0.3); }
  44.86%, 100% { transform: scale(0); }
}
@keyframes la-book-lock-rattle {
  0%, 16.19% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.86% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  28.57% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  35.24% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.9% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  48.57% { transform: rotate(8deg); animation-timing-function: ease-in-out; }
  56.19% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  63.81% { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  71.43%, 100% { transform: none; }
}
@keyframes la-book-lock-yank {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.19% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.86% { transform: translateY(.3px); animation-timing-function: ease-out; }
  28.57% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.24% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.9% { transform: translateY(.3px); animation-timing-function: ease-out; }
  47.62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-lock .la-book-lock__body, .la-book-lock .la-book-lock__fx-flap, .la-book-lock .la-book-lock__fx-flap-fold, .la-book-lock .la-book-lock__cut, .la-book-lock .la-book-lock__cover, .la-book-lock .la-book-lock__padlock, .la-book-lock .la-book-lock__shackle { animation: none !important; } }
`

export function BookLockIcon({ size = 24, animate, className, ...props }: BookLockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-lock-cut-${uid}`
  const coverId = `la-book-lock-cover-${uid}`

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
      className={`la-book-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book-lock__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
        <mask id={coverId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-lock__cover" x="14.65" y="11.65" width="6.85" height="6.85" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-lock__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" />
        <path d="M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        <g mask={`url(#${coverId})`}>
  <g className="la-book-lock__padlock">
    <path className="la-book-lock__shackle" d="M18 6V4a2 2 0 1 0-4 0v2" />
    <rect x="12" y="6" width="8" height="5" rx="1" />
  </g>
        </g>
        <g className="la-book-lock__fx-flap">
          <g className="la-book-lock__fx-flap-fold">
            <path className="la-book-lock__fx-flap-crease" d="M15 17 20 12" />
            <path className="la-book-lock__fx-flap-curl" d="M15 17Q14.65 12.85 15.35 12.35 15.85 11.65 20 12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookLockIcon
