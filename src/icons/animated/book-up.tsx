import type { SVGProps } from 'react'

export interface BookUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Uploaded: after the thud the arrow crouches into the book and shoots up and away, shrinking into the distance;
// a fresh arrow then rises up out of the cover into its place.
const css = `
.la-book-up__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-up__arrow { transform-box: view-box; transform-origin: 12px 7px; }
.la-book-up:hover .la-book-up__body, .la-book-up.la-on .la-book-up__body { animation: la-book-up-tip 1s both; }
.la-book-up:hover .la-book-up__arrow, .la-book-up.la-on .la-book-up__arrow { animation: la-book-up-launch 1s both; }
@keyframes la-book-up-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  30% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  37% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-up-launch {
  0%, 46% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54% { transform: translateY(1.8px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  61% { transform: translateY(-2.4px) scale(.2); opacity: 1; animation-timing-function: linear; }
  62.5% { transform: translateY(-2.6px) scale(.1); opacity: 0; animation-timing-function: steps(1, end); }
  65% { transform: translateY(5.5px) scale(.3); opacity: 0; animation-timing-function: linear; }
  67% { transform: translateY(5px) scale(.35); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-book-up .la-book-up__body, .la-book-up .la-book-up__arrow { animation: none !important; } }
`

export function BookUpIcon({ size = 24, animate, className, ...props }: BookUpIconProps) {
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
      className={`la-book-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-up__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-up__arrow">
          <path d="M12 13V7" />
          <path d="m9 10 3-3 3 3" />
        </g>
      </g>
    </svg>
  )
}

export default BookUpIcon
