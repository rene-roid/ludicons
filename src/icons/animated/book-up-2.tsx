import type { SVGProps } from 'react'

export interface BookUp2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little
// (stroke-width kept at 2), so the raised corner stays in the frame.
// Sent up and out: after the thud the arrow crouches down into the book and shoots up twice, its top chevron punching out through the gap in the cover (it already sits at the frame edge, so the crouch carries the travel).
const css = `
.la-book-up-2__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-up-2:hover .la-book-up-2__body, .la-book-up-2.la-on .la-book-up-2__body { animation: la-book-up-2-tip 1s both; }
.la-book-up-2:hover .la-book-up-2__arrow, .la-book-up-2.la-on .la-book-up-2__arrow { animation: la-book-up-2-pump 1s both; }
@keyframes la-book-up-2-tip {
  0%, 0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-up-2-pump {
  0%, 47% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  57% { transform: translateY(1.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-up-2 .la-book-up-2__body, .la-book-up-2 .la-book-up-2__arrow { animation: none !important; } }
`

export function BookUp2Icon({ size = 24, animate, className, ...props }: BookUp2IconProps) {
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
      className={`la-book-up-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-up-2__body">
        <path d="M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2" />
        <g className="la-book-up-2__arrow">
        <path d="M12 13V7" />
        <path d="m9 10 3-3 3 3" />
        <path d="m9 5 3-3 3 3" />
        </g>
      </g>
    </svg>
  )
}

export default BookUp2Icon
