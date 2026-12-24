import { type SVGProps, useId } from 'react'

export interface BookLockPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). A
// secret diary: the shackle springs open and a heart sneaks up from behind the book, but the lock snaps shut, turns
// solid and pulls it back in.
const css = `
.la-book-lock-playful { overflow: visible; }
.la-book-lock-playful .la-book-lock-playful__fx-heart { opacity: 0; }
.la-book-lock-playful .la-book-lock-playful__shackle { transform-box: view-box; transform-origin: 14px 6px; }
.la-book-lock-playful:hover .la-book-lock-playful__dip, .la-book-lock-playful.la-on .la-book-lock-playful__dip { animation: la-book-lock-playful-dip 1.15s both; }
.la-book-lock-playful:hover .la-book-lock-playful__shackle, .la-book-lock-playful.la-on .la-book-lock-playful__shackle { animation: la-book-lock-playful-shackle 1.15s both; }
.la-book-lock-playful:hover .la-book-lock-playful__body, .la-book-lock-playful.la-on .la-book-lock-playful__body { animation: la-book-lock-playful-body 1.15s both; }
.la-book-lock-playful:hover .la-book-lock-playful__fx-heart, .la-book-lock-playful.la-on .la-book-lock-playful__fx-heart { animation: la-book-lock-playful-heart 1.15s both; }
@keyframes la-book-lock-playful-dip {
  0%, 52.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.09% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.7%, 100% { transform: none; }
}
@keyframes la-book-lock-playful-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.17%, 46.96% { transform: translateY(-.6px) rotate(-26deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.04%, 100% { transform: none; }
}
@keyframes la-book-lock-playful-body {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  53.04% { fill: currentColor; animation-timing-function: steps(1, end); }
  78.26%, 100% { fill: transparent; }
}
@keyframes la-book-lock-playful-heart {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  10.43% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.78%, 46.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.04% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  53.48%, 100% { opacity: 0; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-lock-playful .la-book-lock-playful__dip, .la-book-lock-playful .la-book-lock-playful__shackle, .la-book-lock-playful .la-book-lock-playful__body, .la-book-lock-playful .la-book-lock-playful__fx-heart { animation: none !important; } }
`

export function BookLockPlayfulIcon({ size = 24, animate, className, ...props }: BookLockPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-book-lock-playful-above-${uid}`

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
      className={`la-book-lock-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={aboveId}>
          <path d="M-4-14h32V1H-4z" />
        </clipPath>
      </defs>
      <g className="la-book-lock-playful__dip">
        <g clipPath={`url(#${aboveId})`}>
          <path className="la-book-lock-playful__fx-heart" fill="currentColor" strokeWidth="1.6" d="M7.5-.8 4.6-3.8a1.9 1.9 0 0 1 2.9-2.5 1.9 1.9 0 0 1 2.9 2.5z" />
        </g>
        <path className="la-book-lock-playful__shackle" d="M18 6V4a2 2 0 1 0-4 0v2" />
        <path d="M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" />
        <rect className="la-book-lock-playful__body" width="8" height="5" x="12" y="6" rx="1" />
      </g>
    </svg>
  )
}

export default BookLockPlayfulIcon
