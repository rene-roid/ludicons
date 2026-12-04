import { useId, type SVGProps } from 'react'

export interface BookLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and slammed (shared by the closed books): the front cover swings open on the spine, its free edge
// curling up as it narrows toward the spine (like book-open's page turn), showing a page of text underneath,
// then slams shut past flat and the book jolts. The cover is a stand-in for the parts of Lucide's outline that
// belong to it; a mask moving with it uncovers the page's lines.
// Locked: someone tries to open it, twice; the cover only lifts a crack before the padlock yanks it shut, the
// shackle snapping taut and the lock clanking about on it, and the book shakes its head.
const css = `
.la-book-lock__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-lock__cover, .la-book-lock__shade { transform-box: view-box; transform-origin: 4px 12px; }
.la-book-lock__fx-lid, .la-book-lock__fx-text { opacity: 0; }
.la-book-lock__padlock { transform-box: view-box; transform-origin: 16px 4px; }
.la-book-lock__shackle { transform-box: fill-box; transform-origin: center; }
.la-book-lock:hover .la-book-lock__body, .la-book-lock.la-on .la-book-lock__body { animation: la-book-lock-jolt 1.05s both; }
.la-book-lock:hover .la-book-lock__cover, .la-book-lock.la-on .la-book-lock__cover { animation: la-book-lock-swing 1.05s both; }
.la-book-lock:hover .la-book-lock__shade, .la-book-lock.la-on .la-book-lock__shade { animation: la-book-lock-swing 1.05s both; }
.la-book-lock:hover .la-book-lock__fx-lid, .la-book-lock.la-on .la-book-lock__fx-lid { animation: la-book-lock-show 1.05s linear both; }
.la-book-lock:hover .la-book-lock__fx-text, .la-book-lock.la-on .la-book-lock__fx-text { animation: la-book-lock-show 1.05s linear both; }
.la-book-lock:hover .la-book-lock__padlock, .la-book-lock.la-on .la-book-lock__padlock { animation: la-book-lock-rattle 1.05s both; }
.la-book-lock:hover .la-book-lock__shackle, .la-book-lock.la-on .la-book-lock__shackle { animation: la-book-lock-yank 1.05s both; }
@keyframes la-book-lock-swing {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  16.19% { transform: skewY(-3deg) scaleX(0.84); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.86% { transform: skewY(1deg) scaleX(1.02); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  35.24% { transform: skewY(-3.5deg) scaleX(0.82); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.9% { transform: skewY(1deg) scaleX(1.02); animation-timing-function: ease-out; }
  49.52%, 100% { transform: none; }
}
@keyframes la-book-lock-show {
  0%, 0.95% { opacity: 0; }
  1.05%, 47.62% { opacity: 1; }
  47.72%, 100% { opacity: 0; }
}
@keyframes la-book-lock-jolt {
  0%, 0% { transform: none; }
  41.9% { transform: none; animation-timing-function: ease-in-out; }
  49.52% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  57.14% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  64.76% { transform: rotate(-1.4deg); animation-timing-function: ease-in-out; }
  72.38% { transform: rotate(0.8deg); animation-timing-function: ease-in-out; }
  80.95% { transform: rotate(-0.3deg); animation-timing-function: ease-in-out; }
  89.52%, 100% { transform: none; }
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
@media (prefers-reduced-motion: reduce) { .la-book-lock .la-book-lock__body, .la-book-lock .la-book-lock__cover, .la-book-lock .la-book-lock__shade, .la-book-lock .la-book-lock__fx-lid, .la-book-lock .la-book-lock__fx-text, .la-book-lock .la-book-lock__padlock, .la-book-lock .la-book-lock__shackle { animation: none !important; } }
`

export function BookLockIcon({ size = 24, animate, className, ...props }: BookLockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const shadeId = `la-book-lock-shade-${uid}`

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
        <mask id={shadeId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect className="la-book-lock__shade" x="3" y="1" width="18" height="16.9" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-lock__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" />
        <path d="M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-lock__fx-text" d="M8 13.5h4" mask={`url(#${shadeId})`} />
        <g className="la-book-lock__padlock">
          <path className="la-book-lock__shackle" d="M18 6V4a2 2 0 1 0-4 0v2" />
          <rect x="12" y="6" width="8" height="5" rx="1" />
        </g>
        <g className="la-book-lock__cover">
          <path className="la-book-lock__fx-lid" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H10M20 15v2H6.5" />
        </g>
      </g>
    </svg>
  )
}

export default BookLockIcon
