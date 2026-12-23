import type { SVGProps } from 'react'

export interface SearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hunting around: the magnifier sweeps to one side and to the other in a loop, swung by its handle; then it
// finds something, pounces forward onto it, and the light glints across the glass.
const css = `
.la-search .la-search__swing { transform-box: view-box; transform-origin: 21px 21px; }
.la-search .la-search__fx-glint { opacity: 0; }
.la-search:hover .la-search__reach, .la-search.la-on .la-search__reach { animation: la-search-reach 1.15s both; }
.la-search:hover .la-search__swing, .la-search.la-on .la-search__swing { animation: la-search-swing 1.15s both; }
.la-search:hover .la-search__fx-glint, .la-search.la-on .la-search__fx-glint { animation: la-search-glint 1.15s both; }
@keyframes la-search-reach {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translate(1.6px, 1.6px); animation-timing-function: ease-in-out; }
  17% { transform: none; animation-timing-function: ease-out; }
  28.5% { transform: translate(-1.6px, -1.6px); animation-timing-function: ease-in; }
  40% { transform: none; animation-timing-function: ease-out; }
  47% { transform: translate(1.4px, 1.4px); animation-timing-function: ease-in-out; }
  54% { transform: translate(1.4px, 1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%, 72% { transform: translate(-1.7px, -1.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-search-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-search-glint {
  0%, 52% { opacity: 0; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  74% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: -.7; animation-timing-function: ease-out; }
  79% { opacity: 1; stroke-dasharray: .14 2; stroke-dashoffset: -.86; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; stroke-dasharray: .14 2; stroke-dashoffset: -.86; }
}
@media (prefers-reduced-motion: reduce) { .la-search .la-search__reach, .la-search .la-search__swing, .la-search .la-search__fx-glint { animation: none !important; } }
`

export function SearchIcon({ size = 24, animate, className, ...props }: SearchIconProps) {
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
      <g className="la-search__reach">
        <g className="la-search__swing">
          <path d="m21 21-4.34-4.34" />
          <circle cx="11" cy="11" r="8" />
          <path className="la-search__fx-glint" pathLength={1} strokeWidth={1.6} d="M7 11a4 4 0 0 1 4-4a4 4 0 0 1 4 4" />
        </g>
      </g>
    </svg>
  )
}

export default SearchIcon
