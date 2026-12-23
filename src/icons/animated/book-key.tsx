import { type SVGProps, useId } from 'react'

export interface BookKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Unlocked: the key turns over with a click, and a star shoots up from behind the book, twinkles, and drops back in
// as the key locks up again.
const css = `
.la-book-key { overflow: visible; }
.la-book-key .la-book-key__fx-star { opacity: 0; }
.la-book-key .la-book-key__key { transform-box: view-box; transform-origin: 17px 10px; }
.la-book-key .la-book-key__fx-star { transform-box: view-box; transform-origin: 8.5px -3.5px; }
.la-book-key:hover .la-book-key__dip, .la-book-key.la-on .la-book-key__dip { animation: la-book-key-dip 1.2s both; }
.la-book-key:hover .la-book-key__key, .la-book-key.la-on .la-book-key__key { animation: la-book-key-key 1.2s both; }
.la-book-key:hover .la-book-key__fx-star, .la-book-key.la-on .la-book-key__fx-star { animation: la-book-key-star 1.2s both; }
@keyframes la-book-key-dip {
  0%, 22.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.25% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.33%, 85% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100.83% { transform: none; }
}
@keyframes la-book-key-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.5%, 71.67% { transform: translate(-1.5px, 1px) rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85%, 100% { transform: none; }
}
@keyframes la-book-key-star {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  77.92%, 100% { opacity: 0; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-key .la-book-key__dip, .la-book-key .la-book-key__key, .la-book-key .la-book-key__fx-star { animation: none !important; } }
`

export function BookKeyIcon({ size = 24, animate, className, ...props }: BookKeyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-book-key-above-${uid}`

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
      <defs>
        <clipPath id={aboveId}>
          <path d="M-4-14h32V1H-4z" />
        </clipPath>
      </defs>
      <g className="la-book-key__dip">
        <g clipPath={`url(#${aboveId})`}>
          <path className="la-book-key__fx-star" fill="currentColor" strokeWidth="1.4" d="M8.5-7.8Q9.1-4.1 12.8-3.5 9.1-2.9 8.5.8 7.9-2.9 4.2-3.5 7.9-4.1 8.5-7.8z" />
        </g>
        <path d="M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" />
        <path d="M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-key__key">
          <path d="M17 2v6" />
          <path d="M17 4h2" />
          <circle cx="17" cy="10" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default BookKeyIcon
