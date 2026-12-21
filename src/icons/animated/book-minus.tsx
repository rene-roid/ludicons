import type { SVGProps } from 'react'

export interface BookMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// A book taken away: the minus is rubbed out while the book is lifted, and struck back across in one stroke
// after the thud, at its full line weight throughout.
const css = `
.la-book-minus__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-minus:hover .la-book-minus__body, .la-book-minus.la-on .la-book-minus__body { animation: la-book-minus-tip 1s both; }
.la-book-minus:hover .la-book-minus__minus, .la-book-minus.la-on .la-book-minus__minus { animation: la-book-minus-strike 1s both; }
@keyframes la-book-minus-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-minus-strike {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  66%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-minus .la-book-minus__body, .la-book-minus .la-book-minus__minus { animation: none !important; } }
`

export function BookMinusIcon({ size = 24, animate, className, ...props }: BookMinusIconProps) {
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
      className={`la-book-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-minus__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-minus__minus" pathLength={1} d="M9 10h6" />
      </g>
    </svg>
  )
}

export default BookMinusIcon
