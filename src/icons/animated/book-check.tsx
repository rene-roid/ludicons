import type { SVGProps } from 'react'

export interface BookCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud, bouncing once before it settles. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Read to the end: the check is rubbed out while the book is lifted, and ticked again after the thud, with a pop.
const css = `
.la-book-check__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-check__tick { transform-box: fill-box; transform-origin: center; }
.la-book-check:hover .la-book-check__body, .la-book-check.la-on .la-book-check__body { animation: la-book-check-tip 1s both; }
.la-book-check:hover .la-book-check__check, .la-book-check.la-on .la-book-check__check { animation: la-book-check-tick 1s both; }
.la-book-check:hover .la-book-check__tick, .la-book-check.la-on .la-book-check__tick { animation: la-book-check-pop 1s both; }
@keyframes la-book-check-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: translateX(7.36px) rotate(2.4deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  58% { transform: none; stroke-width: 2px; animation-timing-function: ease-out; }
  63% { transform: translateX(7.36px) rotate(0.6deg) translateX(-7.36px) scale(1); stroke-width: 2px; animation-timing-function: ease-in; }
  68%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-check-tick {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30%, 48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-check-pop {
  0%, 69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77% { transform: scale(1.25) rotate(-6deg); animation-timing-function: ease-in-out; }
  85% { transform: scale(.94) rotate(2deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-check .la-book-check__body, .la-book-check .la-book-check__check, .la-book-check .la-book-check__tick { animation: none !important; } }
`

export function BookCheckIcon({ size = 24, animate, className, ...props }: BookCheckIconProps) {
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
      className={`la-book-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-check__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-check__tick">
        <path className="la-book-check__check" pathLength={1} d="m9 9.5 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default BookCheckIcon
