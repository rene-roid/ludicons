import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BookMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). The
// minus slides back into the spine, then shoots out across the cover from edge to edge, crossing it out, and draws
// in to its own length.
const css = `
.la-book-minus .la-book-minus__fx-bar { opacity: 0; }
.la-book-minus:hover .la-book-minus__fx-bar, .la-book-minus.la-on .la-book-minus__fx-bar { animation: la-book-minus-bar 0.85s both; }
.la-book-minus:hover .la-book-minus__dip, .la-book-minus.la-on .la-book-minus__dip { animation: la-book-minus-dip 0.85s both; }
.la-book-minus:hover .la-book-minus__sign, .la-book-minus.la-on .la-book-minus__sign { animation: la-book-minus-sign 0.85s both; }
@keyframes la-book-minus-bar {
  0% { opacity: 0; stroke-dasharray: 6 40; stroke-dashoffset: -7; animation-timing-function: steps(1, end); }
  0.59% { opacity: 1; stroke-dasharray: 6 40; stroke-dashoffset: -7; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.35% { opacity: 1; stroke-dasharray: 6 40; stroke-dashoffset: 6; animation-timing-function: steps(1, end); }
  23.53% { opacity: 1; stroke-dasharray: 4 40; stroke-dashoffset: 4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.59%, 58.82% { opacity: 1; stroke-dasharray: 20 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.12% { opacity: 1; stroke-dasharray: 6 40; stroke-dashoffset: -7; animation-timing-function: steps(1, end); }
  98.82%, 100% { opacity: 0; stroke-dasharray: 6 40; stroke-dashoffset: -7; }
}
@keyframes la-book-minus-dip {
  0%, 37.65% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.12% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-book-minus-sign {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.59% { opacity: 0; animation-timing-function: steps(1, end); }
  98.82%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-book-minus .la-book-minus__fx-bar, .la-book-minus .la-book-minus__dip, .la-book-minus .la-book-minus__sign { animation: none !important; } }
`

export function BookMinusIcon({ size = 24, animate, className, ...props }: BookMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-minus-page-${uid}`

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
      className={`la-book-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15V17h-15z" />
        </clipPath>
      </defs>
      <g className="la-book-minus__dip">
        <path className="la-book-minus__sign" d="M9 10h6" />
        <g clipPath={`url(#${pageId})`}>
          <path className="la-book-minus__fx-bar" d="M2 10h20" />
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookMinusIcon
