import { type SVGProps, useId } from 'react'

export interface BookHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). A love
// story: the heart fills up and beats, breaks in two, then the halves snap back together and it beats again.
const css = `
.la-book-heart .la-book-heart__fx-love { opacity: 0; }
.la-book-heart .la-book-heart__fx-love { transform-box: view-box; transform-origin: 12px 9.5px; }
.la-book-heart .la-book-heart__left { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-heart .la-book-heart__right { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-heart:hover .la-book-heart__dip, .la-book-heart.la-on .la-book-heart__dip { animation: la-book-heart-dip 1.25s both; }
.la-book-heart:hover .la-book-heart__heart, .la-book-heart.la-on .la-book-heart__heart { animation: la-book-heart-heart 1.25s both; }
.la-book-heart:hover .la-book-heart__fx-love, .la-book-heart.la-on .la-book-heart__fx-love { animation: la-book-heart-love 1.25s both; }
.la-book-heart:hover .la-book-heart__fx-love-whole, .la-book-heart.la-on .la-book-heart__fx-love-whole { animation: la-book-heart-love-whole 1.25s both; }
.la-book-heart:hover .la-book-heart__left, .la-book-heart.la-on .la-book-heart__left { animation: la-book-heart-left 1.25s both; }
.la-book-heart:hover .la-book-heart__fx-love-l, .la-book-heart.la-on .la-book-heart__fx-love-l { animation: la-book-heart-love-l 1.25s both; }
.la-book-heart:hover .la-book-heart__fx-love-r, .la-book-heart.la-on .la-book-heart__fx-love-r { animation: la-book-heart-love-l 1.25s both; }
.la-book-heart:hover .la-book-heart__right, .la-book-heart.la-on .la-book-heart__right { animation: la-book-heart-right 1.25s both; }
@keyframes la-book-heart-dip {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.6% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.2%, 63.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.8% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.4%, 100% { transform: none; }
}
@keyframes la-book-heart-heart {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.2% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-book-heart-love {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.6% { opacity: 1; transform: scale(1.32); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2%, 63.2% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.6% { opacity: 1; transform: scale(1.32); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; transform: none; }
}
@keyframes la-book-heart-love-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  31.2% { opacity: 0; animation-timing-function: steps(1, end); }
  62.4% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-book-heart-left {
  0%, 31.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4%, 55.2% { transform: translateX(-.8px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.2%, 100% { transform: none; }
}
@keyframes la-book-heart-love-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.2% { opacity: 1; animation-timing-function: steps(1, end); }
  63.2%, 100% { opacity: 0; }
}
@keyframes la-book-heart-right {
  0%, 31.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4%, 55.2% { transform: translateX(.8px) rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-heart .la-book-heart__dip, .la-book-heart .la-book-heart__heart, .la-book-heart .la-book-heart__fx-love, .la-book-heart .la-book-heart__fx-love-whole, .la-book-heart .la-book-heart__left, .la-book-heart .la-book-heart__fx-love-l, .la-book-heart .la-book-heart__fx-love-r, .la-book-heart .la-book-heart__right { animation: none !important; } }
`

export function BookHeartIcon({ size = 24, animate, className, ...props }: BookHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const crackLeftId = `la-book-heart-crack-left-${uid}`
  const crackRightId = `la-book-heart-crack-right-${uid}`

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
        <clipPath id={crackLeftId}>
          <path d="M0 0h12v7l-1.2 1.6 2.4 1.2L12 11.6V24H0z" />
        </clipPath>
        <clipPath id={crackRightId}>
          <path d="M24 0H12v7l-1.2 1.6 2.4 1.2L12 11.6V24h12z" />
        </clipPath>
      </defs>
      <g className="la-book-heart__dip">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-heart__heart" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <g className="la-book-heart__fx-love">
          <path className="la-book-heart__fx-love-whole" fill="currentColor" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
          <g className="la-book-heart__left">
            <path className="la-book-heart__fx-love-l" clipPath={`url(#${crackLeftId})`} fill="currentColor" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
          </g>
          <g className="la-book-heart__right">
            <path className="la-book-heart__fx-love-r" clipPath={`url(#${crackRightId})`} fill="currentColor" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookHeartIcon
