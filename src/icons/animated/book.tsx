import { type SVGProps, useId } from 'react'

export interface BookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). A
// bookworm lives in it: it pops up from the pages, looks one way, turns to look the other, and ducks back down.
const css = `
.la-book .la-book__fx-worm { opacity: 0; }
.la-book:hover .la-book__dip, .la-book.la-on .la-book__dip { animation: la-book-dip 1.2s both; }
.la-book:hover .la-book__fx-worm, .la-book.la-on .la-book__fx-worm { animation: la-book-worm 1.2s both; }
.la-book:hover .la-book__fx-worm-r, .la-book.la-on .la-book__fx-worm-r { animation: la-book-worm-r 1.2s both; }
.la-book:hover .la-book__fx-worm-l, .la-book.la-on .la-book__fx-worm-l { animation: la-book-worm-l 1.2s both; }
@keyframes la-book-dip {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 84.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.92% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-book-worm {
  0% { opacity: 0; transform: translateY(13px); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  90.42%, 100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-book-worm-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43.33% { opacity: 0; animation-timing-function: steps(1, end); }
  91.67% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-book-worm-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book .la-book__dip, .la-book .la-book__fx-worm, .la-book .la-book__fx-worm-r, .la-book .la-book__fx-worm-l { animation: none !important; } }
`

export function BookIcon({ size = 24, animate, className, ...props }: BookIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-page-${uid}`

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
      className={`la-book${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
      </defs>
      <g className="la-book__dip">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g clipPath={`url(#${pageId})`}>
          <g className="la-book__fx-worm">
            <path className="la-book__fx-worm-r" fill="currentColor" stroke="none" fillRule="evenodd" d="M7.8 24V8.6A4.4 4.4 0 0 1 12.2 4.2h1.7a3 3 0 0 1 0 6h-.6a1 1 0 0 0-1 1V24zM12.7 6.9a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0-2.3 0" />
            <path className="la-book__fx-worm-l" fill="currentColor" stroke="none" fillRule="evenodd" d="M16.2 24V8.6A4.4 4.4 0 0 0 11.8 4.2h-1.7a3 3 0 0 0 0 6h.6a1 1 0 0 1 1 1V24zM11.3 6.9a1.15 1.15 0 1 1-2.3 0a1.15 1.15 0 1 1 2.3 0" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookIcon
