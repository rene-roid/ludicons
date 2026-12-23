import { type SVGProps, useId } from 'react'

export interface BookXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books).
// Banned: the X is peeled off, raised high and slammed back down so hard that the whole cover turns to ink around
// it, white on black, until the ink runs off.
const css = `
.la-book-x .la-book-x__fx-ink { opacity: 0; }
.la-book-x .la-book-x__cross { transform-box: view-box; transform-origin: 12px 10px; }
.la-book-x:hover .la-book-x__dip, .la-book-x.la-on .la-book-x__dip { animation: la-book-x-dip 1.15s both; }
.la-book-x:hover .la-book-x__cross, .la-book-x.la-on .la-book-x__cross { animation: la-book-x-cross 1.15s both; }
.la-book-x:hover .la-book-x__level, .la-book-x.la-on .la-book-x__level { animation: la-book-x-level 1.15s both; }
.la-book-x:hover .la-book-x__fx-ink, .la-book-x.la-on .la-book-x__fx-ink { animation: la-book-x-ink 1.15s both; }
@keyframes la-book-x-dip {
  0%, 28.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.61% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.22%, 100% { transform: none; }
}
@keyframes la-book-x-cross {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.78%, 21.74% { transform: translate(1px, -1.5px) rotate(-38deg) scale(1.3); stroke-width: 1.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.7%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-x-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  28.7%, 60.87% { transform: translateY(-14.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.7%, 100% { transform: none; }
}
@keyframes la-book-x-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  28.7%, 60.87% { opacity: 1; transform: translateY(-14.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  88.87%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-x .la-book-x__dip, .la-book-x .la-book-x__cross, .la-book-x .la-book-x__level, .la-book-x .la-book-x__fx-ink { animation: none !important; } }
`

export function BookXIcon({ size = 24, animate, className, ...props }: BookXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-x-page-${uid}`
  const dryId = `la-book-x-dry-${uid}`
  const cutId = `la-book-x-cut-${uid}`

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
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
        <clipPath id={dryId}>
          <path className="la-book-x__level" d="M0-8h24v24.5H0z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000">
            <g className="la-book-x__cross">
              <path d="m14.5 7.5-5 5" />
              <path d="m9.5 7.5 5 5" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-book-x__dip">
        <g mask={`url(#${cutId})`}>
          <g clipPath={`url(#${pageId})`}>
            <path className="la-book-x__fx-ink" fill="currentColor" stroke="none" d="M4 16.5h16v16H4z" />
          </g>
        </g>
        <g clipPath={`url(#${dryId})`}>
          <g className="la-book-x__cross">
            <path d="m14.5 7.5-5 5" />
            <path d="m9.5 7.5 5 5" />
          </g>
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookXIcon
