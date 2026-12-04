import type { SVGProps } from 'react'

export interface BookPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// A book added: the plus spins away while the book is lifted, and spins back in after the thud, overshooting.
const css = `
.la-book-plus__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-book-plus:hover .la-book-plus__body, .la-book-plus.la-on .la-book-plus__body { animation: la-book-plus-tip 1s both; }
.la-book-plus:hover .la-book-plus__plus, .la-book-plus.la-on .la-book-plus__plus { animation: la-book-plus-spin 1s both; }
@keyframes la-book-plus-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-plus-spin {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 47% { transform: rotate(-90deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: rotate(10deg) scale(1.22); animation-timing-function: ease-in-out; }
  79% { transform: rotate(-4deg) scale(.95); animation-timing-function: ease-in-out; }
  89% { transform: rotate(1deg) scale(1.02); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-plus .la-book-plus__body, .la-book-plus .la-book-plus__plus { animation: none !important; } }
`

export function BookPlusIcon({ size = 24, animate, className, ...props }: BookPlusIconProps) {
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
      className={`la-book-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-plus__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-plus__plus">
        <path d="M12 7v6" />
        <path d="M9 10h6" />
        </g>
      </g>
    </svg>
  )
}

export default BookPlusIcon
