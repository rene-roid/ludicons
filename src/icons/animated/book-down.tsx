import type { SVGProps } from 'react'

export interface BookDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Downloading: after the thud the arrow winds up and stabs down into the book twice.
const css = `
.la-book-down__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-down:hover .la-book-down__body, .la-book-down.la-on .la-book-down__body { animation: la-book-down-tip 1s both; }
.la-book-down:hover .la-book-down__arrow, .la-book-down.la-on .la-book-down__arrow { animation: la-book-down-pump 1s both; }
@keyframes la-book-down-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-down-pump {
  0%, 47% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  57% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87% { transform: translateY(-.4px); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-down .la-book-down__body, .la-book-down .la-book-down__arrow { animation: none !important; } }
`

export function BookDownIcon({ size = 24, animate, className, ...props }: BookDownIconProps) {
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
      className={`la-book-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-down__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-down__arrow">
        <path d="M12 13V7" />
        <path d="m9 10 3 3 3-3" />
        </g>
      </g>
    </svg>
  )
}

export default BookDownIcon
