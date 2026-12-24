import type { SVGProps } from 'react'

export interface BookKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Unlocked: the key is turned a quarter over with a click and its bow lights up solid while the book is open to
// you; then it is turned back and goes dark.
const css = `
.la-book-key .la-book-key__fx-bow { opacity: 0; }
.la-book-key .la-book-key__key, .la-book-key .la-book-key__fx-bow { transform-box: view-box; transform-origin: 17px 10px; }
.la-book-key:hover .la-book-key__dip, .la-book-key.la-on .la-book-key__dip { animation: la-book-key-dip 0.95s both; }
.la-book-key:hover .la-book-key__key, .la-book-key.la-on .la-book-key__key { animation: la-book-key-key 0.95s both; }
.la-book-key:hover .la-book-key__fx-bow, .la-book-key.la-on .la-book-key__fx-bow { animation: la-book-key-bow 0.95s both; }
@keyframes la-book-key-dip {
  0%, 30.53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.32% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.53%, 100% { transform: none; }
}
@keyframes la-book-key-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.47% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  33.68%, 56.84% { transform: translate(-1.5px, 1px) rotate(-90deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  90.53%, 100% { transform: none; }
}
@keyframes la-book-key-bow {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  26.32% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11%, 56.84% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  80% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  80.53%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-book-key .la-book-key__dip, .la-book-key .la-book-key__key, .la-book-key .la-book-key__fx-bow { animation: none !important; } }
`

export function BookKeyIcon({ size = 24, animate, className, ...props }: BookKeyIconProps) {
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
      className={`la-book-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-key__dip">
        <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
        <path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-key__key">
          <path d="M17 2v6" />
          <path d="M17 4h2" />
          <circle cx="17" cy="10" r="2" />
          <circle className="la-book-key__fx-bow" cx="17" cy="10" r="2" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default BookKeyIcon
