import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BookPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). The
// plus is taken apart, one bar into the spine and the other up over the top edge; then both shoot back in and meet
// in the middle: added.
const css = `
.la-book-plus:hover .la-book-plus__dip, .la-book-plus.la-on .la-book-plus__dip { animation: la-book-plus-dip 0.85s both; }
.la-book-plus:hover .la-book-plus__across, .la-book-plus.la-on .la-book-plus__across { animation: la-book-plus-across 0.85s both; }
.la-book-plus:hover .la-book-plus__upright, .la-book-plus.la-on .la-book-plus__upright { animation: la-book-plus-upright 0.85s both; }
@keyframes la-book-plus-dip {
  0%, 58.82% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.29% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.18%, 100% { transform: none; }
}
@keyframes la-book-plus-across {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.35%, 34.12% { transform: translateX(-12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.88%, 100% { transform: none; }
}
@keyframes la-book-plus-upright {
  0%, 4.71% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.06%, 41.18% { transform: translateY(-12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-plus .la-book-plus__dip, .la-book-plus .la-book-plus__across, .la-book-plus .la-book-plus__upright { animation: none !important; } }
`

export function BookPlusIcon({ size = 24, animate, className, ...props }: BookPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-plus-page-${uid}`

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
      className={`la-book-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
      </defs>
      <g className="la-book-plus__dip">
        <g clipPath={`url(#${pageId})`}>
          <path className="la-book-plus__upright" d="M12 7v6" />
          <path className="la-book-plus__across" d="M9 10h6" />
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookPlusIcon
