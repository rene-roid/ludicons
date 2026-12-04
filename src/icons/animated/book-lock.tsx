import type { SVGProps } from 'react'

export interface BookLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Locked: the padlock hangs on as the book is lifted, and the thud sets it swinging and clanking, the shackle
// jerking taut, dying away.
const css = `
.la-book-lock__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-lock__padlock { transform-box: view-box; transform-origin: 16px 4px; }
.la-book-lock__shackle { transform-box: fill-box; transform-origin: center; }
.la-book-lock:hover .la-book-lock__body, .la-book-lock.la-on .la-book-lock__body { animation: la-book-lock-tip 1s both; }
.la-book-lock:hover .la-book-lock__padlock, .la-book-lock.la-on .la-book-lock__padlock { animation: la-book-lock-swing 1s both; }
.la-book-lock:hover .la-book-lock__shackle, .la-book-lock.la-on .la-book-lock__shackle { animation: la-book-lock-taut 1s both; }
@keyframes la-book-lock-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-lock-swing {
  0%, 4% { transform: none; animation-timing-function: ease-in-out; }
  30%, 45% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  53% { transform: rotate(20deg); animation-timing-function: ease-in-out; }
  62% { transform: rotate(-14deg); animation-timing-function: ease-in-out; }
  71% { transform: rotate(8deg); animation-timing-function: ease-in-out; }
  79% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  87% { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-book-lock-taut {
  0%, 45% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translateY(-1px); animation-timing-function: ease-out; }
  57% { transform: translateY(.3px); animation-timing-function: ease-in-out; }
  65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-lock .la-book-lock__body, .la-book-lock .la-book-lock__padlock, .la-book-lock .la-book-lock__shackle { animation: none !important; } }
`

export function BookLockIcon({ size = 24, animate, className, ...props }: BookLockIconProps) {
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
      <g className="la-book-lock__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" />
        <path d="M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-lock__padlock">
        <path className="la-book-lock__shackle" d="M18 6V4a2 2 0 1 0-4 0v2" />
        <rect x="12" y="6" width="8" height="5" rx="1" />
        </g>
      </g>
    </svg>
  )
}

export default BookLockIcon
