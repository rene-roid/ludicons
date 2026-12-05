import type { SVGProps } from 'react'

export interface BookSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Looked up: after the thud the magnifying glass is picked up off its corner, held closer (it grows) and swept
// over the cover, then set back down in its corner.
const css = `
.la-book-search__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-search__lens { transform-box: view-box; transform-origin: 17px 18px; }
.la-book-search:hover .la-book-search__body, .la-book-search.la-on .la-book-search__body { animation: la-book-search-tip 1.1s both; }
.la-book-search:hover .la-book-search__lens, .la-book-search.la-on .la-book-search__lens { animation: la-book-search-peer 1.1s both; }
@keyframes la-book-search-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  27.27% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  33.64% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.91%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-search-peer {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  55% { transform: translate(-.9px, -1.2px) scale(1.3) rotate(-10deg); animation-timing-function: ease-in-out; }
  66% { transform: translate(-.3px, -1.6px) scale(1.3) rotate(6deg); animation-timing-function: ease-in-out; }
  77% { transform: translate(-1.1px, -.9px) scale(1.3) rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-search .la-book-search__body, .la-book-search .la-book-search__lens { animation: none !important; } }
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
        <g className="la-book-search__lens">
          <path d="m21 22-1.879-1.878" />
          <circle cx="17" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default BookSearchIcon
