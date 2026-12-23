import { type SVGProps, useId } from 'react'

export interface BookDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Downloading: the arrow dives into the pages and the next one follows it from the top, and with each one the pages
// fill up like a progress bar.
const css = `
.la-book-down .la-book-down__fx-arrow, .la-book-down .la-book-down__fx-bar { opacity: 0; }
.la-book-down:hover .la-book-down__dip, .la-book-down.la-on .la-book-down__dip { animation: la-book-down-dip 1.15s both; }
.la-book-down:hover .la-book-down__drop, .la-book-down.la-on .la-book-down__drop { animation: la-book-down-drop 1.15s both; }
.la-book-down:hover .la-book-down__fx-arrow, .la-book-down.la-on .la-book-down__fx-arrow { animation: la-book-down-arrow 1.15s both; }
.la-book-down:hover .la-book-down__fx-bar, .la-book-down.la-on .la-book-down__fx-bar { animation: la-book-down-bar 1.15s both; }
@keyframes la-book-down-dip {
  0%, 20.87% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.78% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.39%, 50.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.35% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.96%, 100% { transform: none; }
}
@keyframes la-book-down-drop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.83% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.87% { transform: translateY(14px); animation-timing-function: steps(1, end); }
  21.04%, 34.78% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.13% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translateY(14px); animation-timing-function: steps(1, end); }
  50.61%, 100% { transform: none; }
}
@keyframes la-book-down-arrow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; animation-timing-function: steps(1, end); }
  60.87%, 100% { opacity: 0; }
}
@keyframes la-book-down-bar {
  0% { opacity: 0; transform: translateX(-16px); animation-timing-function: steps(1, end); }
  20.43% { opacity: 1; transform: translateX(-16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.74%, 50% { opacity: 1; transform: translateX(-8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.3%, 78.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.17% { opacity: 1; transform: translateX(16px); animation-timing-function: steps(1, end); }
  92.61%, 100% { opacity: 0; transform: translateX(16px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-down .la-book-down__dip, .la-book-down .la-book-down__drop, .la-book-down .la-book-down__fx-arrow, .la-book-down .la-book-down__fx-bar { animation: none !important; } }
`

export function BookDownIcon({ size = 24, animate, className, ...props }: BookDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-down-page-${uid}`
  const pagesId = `la-book-down-pages-${uid}`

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
      className={`la-book-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
        <clipPath id={pagesId}>
          <path d="M20 17H6.5a2.5 2.5 0 0 0 0 5H20z" />
        </clipPath>
      </defs>
      <g className="la-book-down__dip">
        <g clipPath={`url(#${pageId})`}>
          <g className="la-book-down__drop">
            <path d="M12 13V7" />
            <path d="m9 10 3 3 3-3" />
            <path className="la-book-down__fx-arrow" d="M12-1v-6M9-4l3 3 3-3" />
          </g>
        </g>
        <g clipPath={`url(#${pagesId})`}>
        <path className="la-book-down__fx-bar" fill="currentColor" stroke="none" d="M4 17h16v5H4z" />
      </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookDownIcon
