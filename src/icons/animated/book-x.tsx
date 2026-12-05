import type { SVGProps } from 'react'

export interface BookXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Crossed out: the X is rubbed out while the book is lifted; after the thud it is slashed back on, one hard
// stroke and then the other, and the book is knocked over on its base by each slash.
const css = `
.la-book-x__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-x__flinch { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-x:hover .la-book-x__flinch, .la-book-x.la-on .la-book-x__flinch { animation: la-book-x-flinch 1.1s both; }
.la-book-x:hover .la-book-x__body, .la-book-x.la-on .la-book-x__body { animation: la-book-x-tip 1.1s both; }
.la-book-x:hover .la-book-x__x1, .la-book-x.la-on .la-book-x__x1 { animation: la-book-x-x1 1.1s both; }
.la-book-x:hover .la-book-x__x2, .la-book-x.la-on .la-book-x__x2 { animation: la-book-x-x2 1.1s both; }
@keyframes la-book-x-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  27.27% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  33.64% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.91%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-x-x1 {
  0%, 8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  26%, 48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-x-x2 {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  21%, 62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-x-flinch {
  0%, 53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateX(.8px) rotate(4deg); animation-timing-function: ease-in-out; }
  67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: translateX(-.8px) rotate(-4deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-x .la-book-x__flinch, .la-book-x .la-book-x__body, .la-book-x .la-book-x__x1, .la-book-x .la-book-x__x2 { animation: none !important; } }
`

export function BookXIcon({ size = 24, animate, className, ...props }: BookXIconProps) {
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
      className={`la-book-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-x__flinch">
        <g className="la-book-x__body">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path className="la-book-x__x1" pathLength={1} d="m9.5 7.5 5 5" />
          <path className="la-book-x__x2" pathLength={1} d="m14.5 7.5-5 5" />
        </g>
      </g>
    </svg>
  )
}

export default BookXIcon
