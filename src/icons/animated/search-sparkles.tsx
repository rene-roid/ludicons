import { type SVGProps } from 'react'

export interface SearchSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A smart search: the two sparkles by the glass draw in one after the other, a big solid one opens up inside the
// glass and closes again, and the two open out to their full size.
const css = `
.la-search-sparkles .la-search-sparkles__big { transform-box: view-box; transform-origin: 19px 8px; }
.la-search-sparkles .la-search-sparkles__small { transform-box: view-box; transform-origin: 15px 3px; }
.la-search-sparkles .la-search-sparkles__fx-star { transform: scale(0); transform-box: view-box; transform-origin: 0px 0px; }
.la-search-sparkles:hover .la-search-sparkles__small, .la-search-sparkles.la-on .la-search-sparkles__small { animation: la-search-sparkles-small 0.95s both; }
.la-search-sparkles:hover .la-search-sparkles__big, .la-search-sparkles.la-on .la-search-sparkles__big { animation: la-search-sparkles-big 0.95s both; }
.la-search-sparkles:hover .la-search-sparkles__fx-star, .la-search-sparkles.la-on .la-search-sparkles__fx-star { animation: la-search-sparkles-fx-star 0.95s both; }
@keyframes la-search-sparkles-small {
  0%, 4.21% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.32% { transform: scale(.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  65.26%, 100% { transform: none; }
}
@keyframes la-search-sparkles-big {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.21%, 48.42% { transform: scale(.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88.42%, 100% { transform: none; }
}
@keyframes la-search-sparkles-fx-star {
  0%, 9.47% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42.11%, 58.95% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.68%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-search-sparkles .la-search-sparkles__small, .la-search-sparkles .la-search-sparkles__big, .la-search-sparkles .la-search-sparkles__fx-star { animation: none !important; } }
`

export function SearchSparklesIcon({ size = 24, animate, className, ...props }: SearchSparklesIconProps) {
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
      className={`la-search-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M18.419 14A8 8 0 1 1 10 3.062" />
      <path d="m21 21-4.34-4.34" />
      <g className="la-search-sparkles__small">
        <path d="M14 3h2" />
        <path d="M15 2v2" />
      </g>
      <g className="la-search-sparkles__big">
        <path d="M19 6v4" />
        <path d="M21 8h-4" />
      </g>
      <g transform="translate(10.3 11.2) scale(5.6)" fill="currentColor" stroke="none">
        <path className="la-search-sparkles__fx-star" d="M0-1C.13-.3.3-.13 1 0 .3.13.13.3 0 1-.13.3-.3.13-1 0-.3-.13-.13-.3 0-1z" />
      </g>
    </svg>
  )
}

export default SearchSparklesIcon
