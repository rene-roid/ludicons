import type { SVGProps } from 'react'

export interface BookTypeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Trying
// the weights: the T swells from regular to a bold black, holds, and slims back down to regular.
const css = `
.la-book-type .la-book-type__letter { transform-box: view-box; transform-origin: 12px 9.5px; }
.la-book-type:hover .la-book-type__dip, .la-book-type.la-on .la-book-type__dip { animation: la-book-type-dip 0.9s both; }
.la-book-type:hover .la-book-type__letter, .la-book-type.la-on .la-book-type__letter { animation: la-book-type-letter 0.9s both; }
@keyframes la-book-type-dip {
  0%, 36.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.78% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.78%, 100% { transform: none; }
}
@keyframes la-book-type-letter {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  40%, 62.22% { transform: scale(1.12); stroke-width: 3.2; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-book-type .la-book-type__dip, .la-book-type .la-book-type__letter { animation: none !important; } }
`

export function BookTypeIcon({ size = 24, animate, className, ...props }: BookTypeIconProps) {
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
      className={`la-book-type${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-type__dip">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g className="la-book-type__letter">
          <path d="M10 13h4" />
          <path d="M12 6v7" />
          <path d="M16 8V6H8v2" />
        </g>
      </g>
    </svg>
  )
}

export default BookTypeIcon
