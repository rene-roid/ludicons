import { type SVGProps, useId } from 'react'

export interface BookBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Place
// saved: the ribbon is pulled up out of the book, then drops back in long and solid, marking the page, before it
// slides up to its place.
const css = `
.la-book-bookmark .la-book-bookmark__fx-line { opacity: 0; }
.la-book-bookmark:hover .la-book-bookmark__dip, .la-book-bookmark.la-on .la-book-bookmark__dip { animation: la-book-bookmark-dip 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__ribbon, .la-book-bookmark.la-on .la-book-bookmark__ribbon { animation: la-book-bookmark-ribbon 1.1s both; }
.la-book-bookmark:hover .la-book-bookmark__fx-line, .la-book-bookmark.la-on .la-book-bookmark__fx-line { animation: la-book-bookmark-line 1.1s both; }
@keyframes la-book-bookmark-dip {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.09% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.27%, 100% { transform: none; }
}
@keyframes la-book-bookmark-ribbon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.91% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 1; }
}
@keyframes la-book-bookmark-line {
  0% { opacity: 0; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.45% { opacity: 1; transform: translateY(-9.6px); fill: transparent; animation-timing-function: steps(1, end); }
  21.82% { opacity: 1; transform: translateY(-9.6px); fill: currentColor; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.45%, 69.09% { opacity: 1; transform: translateY(3.6px); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.45% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; transform: none; fill: currentColor; }
}
@media (prefers-reduced-motion: reduce) { .la-book-bookmark .la-book-bookmark__dip, .la-book-bookmark .la-book-bookmark__ribbon, .la-book-bookmark .la-book-bookmark__fx-line { animation: none !important; } }
`

export function BookBookmarkIcon({ size = 24, animate, className, ...props }: BookBookmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-bookmark-page-${uid}`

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
      className={`la-book-bookmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
      </defs>
      <g className="la-book-bookmark__dip">
        <path className="la-book-bookmark__ribbon" d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" />
        <g clipPath={`url(#${pageId})`}>
          <path className="la-book-bookmark__fx-line" d="M10-12V9.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V-12" />
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookBookmarkIcon
