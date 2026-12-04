import type { SVGProps } from 'react'

export interface BookHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// A favourite: after the thud, the heart on the cover beats twice, lub-dub, and settles.
const css = `
.la-book-heart__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-heart__heart { transform-box: fill-box; transform-origin: 50% 70%; }
.la-book-heart:hover .la-book-heart__body, .la-book-heart.la-on .la-book-heart__body { animation: la-book-heart-tip 1s both; }
.la-book-heart:hover .la-book-heart__heart, .la-book-heart.la-on .la-book-heart__heart { animation: la-book-heart-beat 1s both; }
@keyframes la-book-heart-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-heart-beat {
  0%, 49% { transform: none; animation-timing-function: ease-in; }
  54% { transform: scale(.88, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: scale(1.28); animation-timing-function: ease-in-out; }
  70% { transform: scale(.95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77% { transform: scale(1.17); animation-timing-function: ease-in-out; }
  87% { transform: scale(.97); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-heart .la-book-heart__body, .la-book-heart .la-book-heart__heart { animation: none !important; } }
`

export function BookHeartIcon({ size = 24, animate, className, ...props }: BookHeartIconProps) {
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
      <g className="la-book-heart__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-heart__heart" d="M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </g>
    </svg>
  )
}

export default BookHeartIcon
