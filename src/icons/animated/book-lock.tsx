import { useId, type SVGProps } from 'react'

export interface BookLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked: the shackle swings open and slams shut, and on the click the lock turns solid and ink spreads from it over the
// whole cover; then it runs back into the lock.
const css = `
.la-book-lock__shackle { transform-box: view-box; transform-origin: 18px 6px; }
.la-book-lock__fx-ink { opacity: 0; transform-box: view-box; transform-origin: 16px 6.5px; }
.la-book-lock:hover .la-book-lock__shackle, .la-book-lock.la-on .la-book-lock__shackle { animation: la-book-lock-shackle 1s both; }
.la-book-lock:hover .la-book-lock__lock, .la-book-lock.la-on .la-book-lock__lock { animation: la-book-lock-lock 1s both; }
.la-book-lock:hover .la-book-lock__body, .la-book-lock.la-on .la-book-lock__body { animation: la-book-lock-body 1s steps(1, end) both; }
.la-book-lock:hover .la-book-lock__fx-ink, .la-book-lock.la-on .la-book-lock__fx-ink { animation: la-book-lock-ink 1s both; }
@keyframes la-book-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 25% { transform: rotate(44deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 100% { transform: none; }
}
@keyframes la-book-lock-lock {
  0%, 34% { transform: none; animation-timing-function: steps(1, end); }
  34.1% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-book-lock-body {
  0% { fill: transparent; }
  34% { fill: currentColor; }
  93%, 100% { fill: transparent; }
}
@keyframes la-book-lock-ink {
  0%, 33.9% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  54%, 70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-book-lock .la-book-lock__shackle, .la-book-lock .la-book-lock__lock, .la-book-lock .la-book-lock__body, .la-book-lock .la-book-lock__fx-ink { animation: none !important; } }
`

export function BookLockIcon({ size = 24, animate, className, ...props }: BookLockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <mask id={`la-book-lock-clear-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-book-lock__lock" fill="#000" stroke="#000" strokeWidth={5}>
            <path d="M18 6V4a2 2 0 1 0-4 0v2" />
            <rect x="12" y="6" width="8" height="5" rx="1" />
          </g>
        </mask>
        <clipPath id={`la-book-lock-cover-${uid}`}>
          <path d="M3 19.5v-15A3.5 3.5 0 0 1 6.5 1H19a2 2 0 0 1 2 2V17.500H6.500a2 2 0 0 0-2 2z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-book-lock-clear-${uid})`}>
        <g clipPath={`url(#la-book-lock-cover-${uid})`}>
          <circle className="la-book-lock__fx-ink" cx="16" cy="6.5" r="19" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" />
      <g className="la-book-lock__lock">
        <path className="la-book-lock__shackle" d="M18 6V4a2 2 0 1 0-4 0v2" />
        <rect className="la-book-lock__body" x="12" y="6" width="8" height="5" rx="1" />
      </g>
    </svg>
  )
}

export default BookLockIcon
