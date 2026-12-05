import type { SVGProps } from 'react'

export interface BookTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// The title is written: both lines are rubbed out while the book hangs in the air, and after the thud they are written
// in again with a pen, left to right, the top line and then the longer one under it.
const css = `
.la-book-text__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-text:hover .la-book-text__body, .la-book-text.la-on .la-book-text__body { animation: la-book-text-tip 1s both; }
.la-book-text:hover .la-book-text__line1, .la-book-text.la-on .la-book-text__line1 { animation: la-book-text-write1 1s both; }
.la-book-text:hover .la-book-text__line2, .la-book-text.la-on .la-book-text__line2 { animation: la-book-text-write2 1s both; }
@keyframes la-book-text-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-text-write1 {
  0%, 24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  33%, 46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-text-write2 {
  0%, 26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  35%, 55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  73%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-text .la-book-text__body, .la-book-text .la-book-text__line1, .la-book-text .la-book-text__line2 { animation: none !important; } }
`

export function BookTextIcon({ size = 24, animate, className, ...props }: BookTextIconProps) {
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
      className={`la-book-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-text__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path className="la-book-text__line2" pathLength={1} d="M8 11h8" />
        <path className="la-book-text__line1" pathLength={1} d="M8 7h6" />
      </g>
    </svg>
  )
}

export default BookTextIcon
