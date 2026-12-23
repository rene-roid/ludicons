import { type SVGProps, useId } from 'react'

export interface BookExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Read
// this! The whole cover lights up like an alarm, twice, with the exclamation mark jumping to attention in white
// each time.
const css = `
.la-book-exclamation-point .la-book-exclamation-point__fx-ink { opacity: 0; }
.la-book-exclamation-point:hover .la-book-exclamation-point__dip, .la-book-exclamation-point.la-on .la-book-exclamation-point__dip { animation: la-book-exclamation-point-dip 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__mark, .la-book-exclamation-point.la-on .la-book-exclamation-point__mark { animation: la-book-exclamation-point-mark 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__level, .la-book-exclamation-point.la-on .la-book-exclamation-point__level { animation: la-book-exclamation-point-level 1.15s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-ink, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-ink { animation: la-book-exclamation-point-ink 1.15s both; }
@keyframes la-book-exclamation-point-dip {
  0%, 15.65% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.57% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.17%, 53.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.43%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-mark {
  0%, 5.22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.3% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52%, 43.48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.78%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5.22% { transform: translateY(-14.5px); animation-timing-function: steps(1, end); }
  28.7% { transform: none; animation-timing-function: steps(1, end); }
  43.48% { transform: translateY(-14.5px); animation-timing-function: steps(1, end); }
  76.52%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.22% { opacity: 1; transform: translateY(-14.5px); animation-timing-function: steps(1, end); }
  28.7% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; transform: translateY(-14.5px); animation-timing-function: steps(1, end); }
  76.52%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-exclamation-point .la-book-exclamation-point__dip, .la-book-exclamation-point .la-book-exclamation-point__mark, .la-book-exclamation-point .la-book-exclamation-point__level, .la-book-exclamation-point .la-book-exclamation-point__fx-ink { animation: none !important; } }
`

export function BookExclamationPointIcon({ size = 24, animate, className, ...props }: BookExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-exclamation-point-page-${uid}`
  const dryId = `la-book-exclamation-point-dry-${uid}`
  const cutId = `la-book-exclamation-point-cut-${uid}`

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
      className={`la-book-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
        <clipPath id={dryId}>
          <path className="la-book-exclamation-point__level" d="M0-8h24v24.5H0z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000">
            <g className="la-book-exclamation-point__mark">
              <path d="M12 13h.01" />
              <path d="M12 6v3" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-book-exclamation-point__dip">
        <g mask={`url(#${cutId})`}>
          <g clipPath={`url(#${pageId})`}>
            <path className="la-book-exclamation-point__fx-ink" fill="currentColor" stroke="none" d="M4 16.5h16v16H4z" />
          </g>
        </g>
        <g clipPath={`url(#${dryId})`}>
          <g className="la-book-exclamation-point__mark">
            <path d="M12 13h.01" />
            <path d="M12 6v3" />
          </g>
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookExclamationPointIcon
