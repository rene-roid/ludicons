import type { SVGProps } from 'react'

export interface BookSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Looked up: after the thud the magnifying glass slips out of its corner (squeezing diagonally between the page
// line and the cover's edge), slides up onto the empty cover and scans it from side to side, tilting as it goes,
// then slides back down into its corner. While it is away the book is whole (__fx patches close the corner).
const css = `
.la-book-search__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-search__lens { transform-box: view-box; transform-origin: 17px 18px; }
.la-book-search__fx-heal { opacity: 0; }
.la-book-search:hover .la-book-search__body, .la-book-search.la-on .la-book-search__body { animation: la-book-search-tip 1.25s both; }
.la-book-search:hover .la-book-search__lens, .la-book-search.la-on .la-book-search__lens { animation: la-book-search-scan 1.25s both; }
.la-book-search:hover .la-book-search__fx-heal, .la-book-search.la-on .la-book-search__fx-heal { animation: la-book-search-heal 1.25s steps(1, end) both; }
@keyframes la-book-search-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  29.6% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-search-scan {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  45% { transform: translate(-2.5px, -4px); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  51% { transform: translate(-5px, -8px) rotate(-6deg); animation-timing-function: ease-in-out; }
  61% { transform: translate(-8px, -8px) rotate(8deg); animation-timing-function: ease-in-out; }
  71% { transform: translate(-4px, -8.5px) rotate(-5deg); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  79% { transform: translate(-2.5px, -4px); animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-book-search-heal {
  0% { opacity: 0; }
  48.5% { opacity: 1; }
  75%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-search .la-book-search__body, .la-book-search .la-book-search__lens, .la-book-search .la-book-search__fx-heal { animation: none !important; } }
`

export function BookSearchIcon({ size = 24, animate, className, ...props }: BookSearchIconProps) {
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
      className={`la-book-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-search__body">
        <path d="M11 22H5.5a1 1 0 0 1 0-5h4.501" />
        <path d="M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8" />
        <path className="la-book-search__fx-heal" d="M19 11v10a1 1 0 0 1-1 1h-7" />
        <path className="la-book-search__fx-heal" d="M10.001 17H19" />
        <g className="la-book-search__lens">
          <path d="m21 22-1.879-1.878" />
          <circle cx="17" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default BookSearchIcon
