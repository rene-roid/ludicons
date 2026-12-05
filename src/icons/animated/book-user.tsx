import type { SVGProps } from 'react'

export interface BookUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// The little person on the cover cowers while the book is hoisted (shrinking down onto its shoulders' base)
// and, once the book has landed, pops its head back up and settles.
const css = `
.la-book-user__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-user__fig { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-user:hover .la-book-user__body, .la-book-user.la-on .la-book-user__body { animation: la-book-user-tip 1s both; }
.la-book-user:hover .la-book-user__fig, .la-book-user.la-on .la-book-user__fig { animation: la-book-user-cower 1s both; }
.la-book-user:hover .la-book-user__head, .la-book-user.la-on .la-book-user__head { animation: la-book-user-pop 1s both; }
@keyframes la-book-user-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-user-cower {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24%, 46% { transform: scale(.74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: scale(1.04, 1.1); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@keyframes la-book-user-pop {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateY(-1.5px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-user .la-book-user__body, .la-book-user .la-book-user__fig, .la-book-user .la-book-user__head { animation: none !important; } }
`

export function BookUserIcon({ size = 24, animate, className, ...props }: BookUserIconProps) {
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
      className={`la-book-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-user__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-user__fig">
          <path d="M15 13a3 3 0 1 0-6 0" />
          <circle className="la-book-user__head" cx="12" cy="8" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default BookUserIcon
