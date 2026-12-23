import { type SVGProps, useId } from 'react'

export interface BookUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Uploading: the arrow crouches and shoots up out of the cover, the next one comes up from the pages behind it, and
// with each one the pages fill up like a progress bar.
const css = `
.la-book-up .la-book-up__fx-arrow, .la-book-up .la-book-up__fx-bar { opacity: 0; }
.la-book-up:hover .la-book-up__dip, .la-book-up.la-on .la-book-up__dip { animation: la-book-up-dip 1.15s both; }
.la-book-up:hover .la-book-up__lift, .la-book-up.la-on .la-book-up__lift { animation: la-book-up-lift 1.15s both; }
.la-book-up:hover .la-book-up__fx-arrow, .la-book-up.la-on .la-book-up__fx-arrow { animation: la-book-up-arrow 1.15s both; }
.la-book-up:hover .la-book-up__fx-bar, .la-book-up.la-on .la-book-up__fx-bar { animation: la-book-up-bar 1.15s both; }
@keyframes la-book-up-dip {
  0%, 13.04% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.96% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.57%, 42.61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.52% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.13%, 100% { transform: none; }
}
@keyframes la-book-up-lift {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.04% { transform: translateY(2px); animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  23.48% { transform: translateY(-14px); animation-timing-function: steps(1, end); }
  23.65%, 33.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.61% { transform: translateY(2px); animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  53.04% { transform: translateY(-14px); animation-timing-function: steps(1, end); }
  53.22%, 100% { transform: none; }
}
@keyframes la-book-up-arrow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; animation-timing-function: steps(1, end); }
  60.87%, 100% { opacity: 0; }
}
@keyframes la-book-up-bar {
  0% { opacity: 0; transform: translateX(-16px); animation-timing-function: steps(1, end); }
  18.7% { opacity: 1; transform: translateX(-16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 48.26% { opacity: 1; transform: translateX(-8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.57%, 78.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.17% { opacity: 1; transform: translateX(16px); animation-timing-function: steps(1, end); }
  92.61%, 100% { opacity: 0; transform: translateX(16px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-up .la-book-up__dip, .la-book-up .la-book-up__lift, .la-book-up .la-book-up__fx-arrow, .la-book-up .la-book-up__fx-bar { animation: none !important; } }
`

export function BookUpIcon({ size = 24, animate, className, ...props }: BookUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-up-page-${uid}`
  const pagesId = `la-book-up-pages-${uid}`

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
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
        <clipPath id={pagesId}>
          <path d="M20 17H6.5a2.5 2.5 0 0 0 0 5H20z" />
        </clipPath>
      </defs>
      <g className="la-book-up__dip">
        <g clipPath={`url(#${pageId})`}>
          <g className="la-book-up__lift">
            <path d="M12 13V7" />
            <path d="m9 10 3-3 3 3" />
            <path className="la-book-up__fx-arrow" d="M12 27v-6M9 24l3-3 3 3" />
          </g>
        </g>
        <g clipPath={`url(#${pagesId})`}>
        <path className="la-book-up__fx-bar" fill="currentColor" stroke="none" d="M4 17h16v5H4z" />
      </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookUpIcon
