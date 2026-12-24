import { useId, type SVGProps } from 'react'

export interface BookSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching the book: the magnifying glass leaves its corner, sweeps across the cover, and back in its place it lights up solid:
// found. While it is away the book closes up behind it (the __fx-heal lines).
const css = `
.la-book-search__lens, .la-book-search__fx-solid { transform-box: view-box; transform-origin: 17px 18px; }
.la-book-search__fx-solid, .la-book-search__fx-heal { opacity: 0; }
.la-book-search:hover .la-book-search__lens, .la-book-search.la-on .la-book-search__lens { animation: la-book-search-lens 1s both; }
.la-book-search:hover .la-book-search__fx-solid, .la-book-search.la-on .la-book-search__fx-solid { animation: la-book-search-solid 1s both; }
.la-book-search:hover .la-book-search__fx-heal, .la-book-search.la-on .la-book-search__fx-heal { animation: la-book-search-heal 1s both; }
@keyframes la-book-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  23% { transform: translate(-8.4px, -10.4px) scale(1.05); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  44% { transform: translate(-3.6px, -9.4px) scale(1.05); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  63%, 100% { transform: none; }
}
@keyframes la-book-search-solid {
  0%, 63% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  63.1% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-book-search-heal {
  0%, 5.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  54.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-book-search .la-book-search__lens, .la-book-search .la-book-search__fx-solid, .la-book-search .la-book-search__fx-heal { animation: none !important; } }
`

export function BookSearchIcon({ size = 24, animate, className, ...props }: BookSearchIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-book-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-book-search-clear-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-book-search__lens" fill="#000" stroke="#000" strokeWidth={4.6}>
            <circle cx="17" cy="18" r="3" />
            <path d="m21 22-1.879-1.878" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-book-search-clear-${uid})`}>
        <path d="M11 22H5.5a1 1 0 0 1 0-5h4.501" />
        <path d="M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8" />
        <path className="la-book-search__fx-heal" pathLength={1} d="M19 11v10a1 1 0 0 1-1 1H11" />
        <path className="la-book-search__fx-heal" pathLength={1} d="M19 17H10" />
      </g>
      <g className="la-book-search__lens">
        <circle className="la-book-search__fx-solid" cx="17" cy="18" r="3" fill="currentColor" />
        <circle cx="17" cy="18" r="3" />
        <path d="m21 22-1.879-1.878" />
      </g>
    </svg>
  )
}

export default BookSearchIcon
