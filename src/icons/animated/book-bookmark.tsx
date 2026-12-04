import type { SVGProps } from 'react'

export interface BookBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Marked: the ribbon hanging from the top flops as the book lands, stretching down and springing back up.
const css = `
.la-book-bookmark__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-bookmark__ribbon { transform-box: view-box; transform-origin: 13px 2px; }
.la-book-bookmark:hover .la-book-bookmark__body, .la-book-bookmark.la-on .la-book-bookmark__body { animation: la-book-bookmark-tip 1s both; }
.la-book-bookmark:hover .la-book-bookmark__ribbon, .la-book-bookmark.la-on .la-book-bookmark__ribbon { animation: la-book-bookmark-flop 1s both; }
@keyframes la-book-bookmark-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-bookmark-flop {
  0%, 4% { transform: none; animation-timing-function: ease-in-out; }
  30%, 43% { transform: scaleY(.88); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: scaleY(1.4); animation-timing-function: ease-in-out; }
  62% { transform: scaleY(.82); animation-timing-function: ease-in-out; }
  71% { transform: scaleY(1.12); animation-timing-function: ease-in-out; }
  80% { transform: scaleY(.96); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-bookmark .la-book-bookmark__body, .la-book-bookmark .la-book-bookmark__ribbon { animation: none !important; } }
`

export function BookBookmarkIcon({ size = 24, animate, className, ...props }: BookBookmarkIconProps) {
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
      className={`la-book-bookmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-bookmark__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-bookmark__ribbon" d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" />
      </g>
    </svg>
  )
}

export default BookBookmarkIcon
