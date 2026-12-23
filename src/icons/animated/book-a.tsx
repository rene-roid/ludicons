import { type SVGProps, useId } from 'react'

export interface BookAIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Learning the alphabet: the A rolls down off the cover and a B comes round, then a C, and the reel ends on A
// again.
const css = `
.la-book-a .la-book-a__fx-next { opacity: 0; }
.la-book-a:hover .la-book-a__dip, .la-book-a.la-on .la-book-a__dip { animation: la-book-a-dip 1.15s both; }
.la-book-a:hover .la-book-a__reel, .la-book-a.la-on .la-book-a__reel { animation: la-book-a-reel 1.15s both; }
.la-book-a:hover .la-book-a__fx-next, .la-book-a.la-on .la-book-a__fx-next { animation: la-book-a-next 1.15s both; }
@keyframes la-book-a-dip {
  0%, 16.52% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.43% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.04%, 44.35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.26% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.87%, 72.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.09% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.7%, 100% { transform: none; }
}
@keyframes la-book-a-reel {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52%, 28.7% { transform: translateY(14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.35%, 56.52% { transform: translateY(28px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.17% { transform: translateY(42px); animation-timing-function: steps(1, end); }
  72.26%, 100% { transform: none; }
}
@keyframes la-book-a-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  72.26%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-a .la-book-a__dip, .la-book-a .la-book-a__reel, .la-book-a .la-book-a__fx-next { animation: none !important; } }
`

export function BookAIcon({ size = 24, animate, className, ...props }: BookAIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-a-page-${uid}`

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
      className={`la-book-a${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
      </defs>
      <g className="la-book-a__dip">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g clipPath={`url(#${pageId})`}>
          <g className="la-book-a__reel">
            <path d="m8 13 4-7 4 7" />
            <path d="M9.1 11h5.7" />
            <path className="la-book-a__fx-next" d="M9-1h4.3a1.8 1.8 0 0 0 0-3.6H9h3.7a1.7 1.7 0 0 0 0-3.4H9z" />
            <path className="la-book-a__fx-next" d="M15.2-20.8a3.6 3.6 0 1 0 0 4.6" />
            <path className="la-book-a__fx-next" d="m8-29 4-7 4 7M9.1-31h5.7" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookAIcon
