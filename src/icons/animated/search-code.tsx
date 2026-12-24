import { type SVGProps, useId } from 'react'

export interface SearchCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching the code: the angle brackets run up out of the glass and lines of code come through it, indented
// like a program; the glass stops on them for a beat, then they run on and the brackets are back.
const css = `
.la-search-code .la-search-code__fx-code, .la-search-code .la-search-code__fx-next { opacity: 0; }
.la-search-code:hover .la-search-code__lens, .la-search-code.la-on .la-search-code__lens { animation: la-search-code-lens 1s both; }
.la-search-code:hover .la-search-code__reel, .la-search-code.la-on .la-search-code__reel { animation: la-search-code-reel 1s both; }
.la-search-code:hover .la-search-code__fx-code, .la-search-code.la-on .la-search-code__fx-code { animation: la-search-code-code 1s both; }
.la-search-code:hover .la-search-code__fx-next, .la-search-code.la-on .la-search-code__fx-next { animation: la-search-code-code 1s both; }
@keyframes la-search-code-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 60% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-search-code-reel {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 58% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { transform: translate(0px, -34px); animation-timing-function: steps(1, end); }
  88.5%, 100% { transform: none; }
}
@keyframes la-search-code-code {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-code .la-search-code__lens, .la-search-code .la-search-code__reel, .la-search-code .la-search-code__fx-code, .la-search-code .la-search-code__fx-next { animation: none !important; } }
`

export function SearchCodeIcon({ size = 24, animate, className, ...props }: SearchCodeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glassId = `la-search-code-glass-${uid}`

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
      className={`la-search-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={glassId}>
          <circle cx="11" cy="11" r="6.6" />
        </clipPath>
      </defs>
      <g className="la-search-code__lens">
        <g clipPath={`url(#${glassId})`}>
          <g className="la-search-code__reel">
            <path d="m13 13.5 2-2.5-2-2.5" />
            <path d="M9 8.5 7 11l2 2.5" />
            <path className="la-search-code__fx-code" d="M8 24h4M10.2 28h4.6M8 32h4" />
            <path className="la-search-code__fx-next" d="m13 47.5 2-2.5-2-2.5M9 42.5 7 45l2 2.5" />
          </g>
        </g>
        <path d="m21 21-4.3-4.3" />
        <circle cx="11" cy="11" r="8" />
      </g>
    </svg>
  )
}

export default SearchCodeIcon
