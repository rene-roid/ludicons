import type { SVGProps } from 'react'

export interface BookLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked: someone yanks the cover open, twice, and the whole book jerks up at its free edge; the shackle snaps taut,
// the padlock holds, and it swings and clanks against the cover, dying away.
const css = `
.la-book-lock__body { transform-box: view-box; transform-origin: 4px 22px; }
.la-book-lock__padlock { transform-box: view-box; transform-origin: 16px 4px; }
.la-book-lock__shackle { transform-box: fill-box; transform-origin: center; }
.la-book-lock:hover .la-book-lock__body, .la-book-lock.la-on .la-book-lock__body { animation: la-book-lock-yank 0.88s both; }
.la-book-lock:hover .la-book-lock__padlock, .la-book-lock.la-on .la-book-lock__padlock { animation: la-book-lock-swing 0.88s both; }
.la-book-lock:hover .la-book-lock__shackle, .la-book-lock.la-on .la-book-lock__shackle { animation: la-book-lock-taut 0.88s both; }
@keyframes la-book-lock-yank {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  7.95% { transform: rotate(1deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.05% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.86% { transform: rotate(0.8deg); animation-timing-function: ease-out; }
  29.55% { transform: rotate(1.2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.64% { transform: rotate(-3.2deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  54.55% { transform: rotate(-0.5deg); animation-timing-function: ease-in-out; }
  63.64%, 100% { transform: none; }
}
@keyframes la-book-lock-swing {
  0%, 0% { transform: none; }
  14.77% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  23.86% { transform: rotate(-16deg); animation-timing-function: ease-in-out; }
  32.95% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  40.91% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  50% { transform: rotate(-22deg); animation-timing-function: ease-in-out; }
  60.23% { transform: rotate(15deg); animation-timing-function: ease-in-out; }
  70.45% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  79.55% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  87.5% { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  94.32%, 100% { transform: none; }
}
@keyframes la-book-lock-taut {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  7.95% { transform: translateY(0.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.05% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.86% { transform: translateY(0.4px); animation-timing-function: ease-out; }
  29.55% { transform: translateY(0.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.64% { transform: translateY(-1.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: translateY(0.4px); animation-timing-function: ease-out; }
  53.41%, 100% { transform: none; }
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
