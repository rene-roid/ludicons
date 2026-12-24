import { type SVGProps, useId } from 'react'

export interface SearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching: the glass sweeps down over a list, whose lines race up through it, and stops on the right one,
// which stands out thick and solid in the middle; it holds, then the list runs on and the glass comes back to
// its place.
const css = `
.la-search .la-search__fx-row, .la-search .la-search__fx-match { opacity: 0; }
.la-search:hover .la-search__lens, .la-search.la-on .la-search__lens { animation: la-search-lens 0.96s both; }
.la-search:hover .la-search__reel, .la-search.la-on .la-search__reel { animation: la-search-reel 0.96s both; }
.la-search:hover .la-search__fx-row, .la-search.la-on .la-search__fx-row { animation: la-search-rows 0.96s both; }
.la-search:hover .la-search__fx-match, .la-search.la-on .la-search__fx-match { animation: la-search-rows 0.96s both; }
@keyframes la-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.54% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.79%, 66.67% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.58%, 100% { transform: none; }
}
@keyframes la-search-reel {
  0%, 6.25% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  46.88%, 67.71% { transform: translate(0px, -26px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  88.54% { transform: translate(0px, -41px); animation-timing-function: steps(1, end); }
  89.06%, 100% { transform: none; }
}
@keyframes la-search-rows {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.04% { opacity: 1; animation-timing-function: steps(1, end); }
  88.54%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search .la-search__lens, .la-search .la-search__reel, .la-search .la-search__fx-row, .la-search .la-search__fx-match { animation: none !important; } }
`

export function SearchIcon({ size = 24, animate, className, ...props }: SearchIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glassId = `la-search-glass-${uid}`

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
      className={`la-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={glassId}>
          <circle cx="11" cy="11" r="6.6" />
        </clipPath>
      </defs>
      <g className="la-search__lens">
        <g clipPath={`url(#${glassId})`}>
          <g className="la-search__reel">
            <path className="la-search__fx-row" d="M7 22h8M7 27h5M7 32h7M8 42h6" />
            <path className="la-search__fx-match" strokeWidth={4.4} d="M8.6 37h4.8" />
          </g>
        </g>
        <path d="m21 21-4.34-4.34" />
        <circle cx="11" cy="11" r="8" />
      </g>
    </svg>
  )
}

export default SearchIcon
