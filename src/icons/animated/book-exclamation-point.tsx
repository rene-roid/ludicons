import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BookExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Read
// this: the exclamation mark jumps to attention, and as it lands ink spreads out from it over the whole cover, with
// the mark in white; then the ink runs back into it.
const css = `
.la-book-exclamation-point .la-book-exclamation-point__fx-ink { opacity: 0; }
.la-book-exclamation-point .la-book-exclamation-point__fx-reach { transform: scale(0); }
.la-book-exclamation-point .la-book-exclamation-point__fx-ink, .la-book-exclamation-point .la-book-exclamation-point__fx-reach { transform-box: view-box; transform-origin: 12px 11px; }
.la-book-exclamation-point:hover .la-book-exclamation-point__dip, .la-book-exclamation-point.la-on .la-book-exclamation-point__dip { animation: la-book-exclamation-point-dip 1s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__mark, .la-book-exclamation-point.la-on .la-book-exclamation-point__mark { animation: la-book-exclamation-point-mark 1s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-ink, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-ink { animation: la-book-exclamation-point-ink 1s both; }
.la-book-exclamation-point:hover .la-book-exclamation-point__fx-reach, .la-book-exclamation-point.la-on .la-book-exclamation-point__fx-reach { animation: la-book-exclamation-point-reach 1s both; }
@keyframes la-book-exclamation-point-dip {
  0%, 25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.5% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 100% { transform: none; }
}
@keyframes la-book-exclamation-point-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  90% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-book-exclamation-point-reach {
  0%, 25% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 62% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  90%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-book-exclamation-point .la-book-exclamation-point__dip, .la-book-exclamation-point .la-book-exclamation-point__mark, .la-book-exclamation-point .la-book-exclamation-point__fx-ink, .la-book-exclamation-point .la-book-exclamation-point__fx-reach { animation: none !important; } }
`

export function BookExclamationPointIcon({ size = 24, animate, className, ...props }: BookExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-exclamation-point-page-${uid}`
  const cutId = `la-book-exclamation-point-cut-${uid}`
  const dryId = `la-book-exclamation-point-dry-${uid}`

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
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-book-exclamation-point__mark" stroke="#000">
            <path d="M12 13h.01" />
            <path d="M12 6v3" />
          </g>
        </mask>
        <mask id={dryId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-book-exclamation-point__fx-reach" cx="12" cy="11" r="12" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-book-exclamation-point__dip">
        <g mask={`url(#${cutId})`}>
          <g clipPath={`url(#${pageId})`}>
            <circle className="la-book-exclamation-point__fx-ink" cx="12" cy="11" r="12" fill="currentColor" stroke="none" />
          </g>
        </g>
        <g mask={`url(#${dryId})`}>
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
