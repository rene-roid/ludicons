import { type SVGProps, useId } from 'react'

export interface BookCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Read
// to the end: ink rises up the cover like reading progress until it is full, the check is flicked on in white, and
// the ink runs back down.
const css = `
.la-book-check .la-book-check__fx-ink { opacity: 0; }
.la-book-check:hover .la-book-check__dip, .la-book-check.la-on .la-book-check__dip { animation: la-book-check-dip 1.15s both; }
.la-book-check:hover .la-book-check__tick, .la-book-check.la-on .la-book-check__tick { animation: la-book-check-tick 1.15s both; }
.la-book-check:hover .la-book-check__level, .la-book-check.la-on .la-book-check__level { animation: la-book-check-level 1.15s both; }
.la-book-check:hover .la-book-check__fx-ink, .la-book-check.la-on .la-book-check__fx-ink { animation: la-book-check-ink 1.15s both; }
@keyframes la-book-check-dip {
  0%, 48.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.61% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.22%, 100% { transform: none; }
}
@keyframes la-book-check-tick {
  0%, 26.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.52%, 40.87% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.7%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-check-level {
  0%, 2.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.78%, 69.57% { transform: translateY(-14.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: none; }
}
@keyframes la-book-check-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.78%, 69.57% { opacity: 1; transform: translateY(-14.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.09%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-check .la-book-check__dip, .la-book-check .la-book-check__tick, .la-book-check .la-book-check__level, .la-book-check .la-book-check__fx-ink { animation: none !important; } }
`

export function BookCheckIcon({ size = 24, animate, className, ...props }: BookCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-check-page-${uid}`
  const dryId = `la-book-check-dry-${uid}`
  const cutId = `la-book-check-cut-${uid}`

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
      className={`la-book-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
        <clipPath id={dryId}>
          <path className="la-book-check__level" d="M0-8h24v24.5H0z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000">
            <path className="la-book-check__tick" pathLength={1} d="m9 9.5 2 2 4-4" />
          </g>
        </mask>
      </defs>
      <g className="la-book-check__dip">
        <g mask={`url(#${cutId})`}>
          <g clipPath={`url(#${pageId})`}>
            <path className="la-book-check__fx-ink" fill="currentColor" stroke="none" d="M4 16.5h16v16H4z" />
          </g>
        </g>
        <g clipPath={`url(#${dryId})`}>
          <path className="la-book-check__tick" pathLength={1} d="m9 9.5 2 2 4-4" />
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookCheckIcon
