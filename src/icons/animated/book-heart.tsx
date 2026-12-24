import { useId, type SVGProps } from 'react'

export interface BookHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the heart is pressed like a button, springs up filled solid and beats once more, and the ink opens up from
// its middle until only the outline is left.
const css = `
.la-book-heart__heart, .la-book-heart__fx-ink, .la-book-heart__hole { transform-box: view-box; transform-origin: 12px 9px; }
.la-book-heart__fx-ink, .la-book-heart__hole { transform: scale(0); }
.la-book-heart:hover .la-book-heart__heart, .la-book-heart.la-on .la-book-heart__heart { animation: la-book-heart-heart .9s both; }
.la-book-heart:hover .la-book-heart__fx-ink, .la-book-heart.la-on .la-book-heart__fx-ink { animation: la-book-heart-ink .9s both; }
.la-book-heart:hover .la-book-heart__hole, .la-book-heart.la-on .la-book-heart__hole { animation: la-book-heart-hole .9s both; }
@keyframes la-book-heart-heart {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56%, 18.89% { transform: scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.56% { transform: scale(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.78%, 66.67% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@keyframes la-book-heart-ink {
  0%, 17.78% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.22% { transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { transform: scale(0); }
}
@keyframes la-book-heart-hole {
  0%, 66.67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-heart .la-book-heart__heart, .la-book-heart .la-book-heart__fx-ink, .la-book-heart .la-book-heart__hole { animation: none !important; } }
`

export function BookHeartIcon({ size = 24, animate, className, ...props }: BookHeartIconProps) {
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
      className={`la-book-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-book-heart-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-book-heart__hole" fill="#000" stroke="none" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </mask>
      </defs>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <g className="la-book-heart__heart">
        <path d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <g mask={`url(#la-book-heart-ink-${uid})`}>
          <path className="la-book-heart__fx-ink" fill="currentColor" stroke="none" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </g>
      </g>
    </svg>
  )
}

export default BookHeartIcon
