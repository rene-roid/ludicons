import { type SVGProps, useId } from 'react'

export interface SearchCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found: the tick is pulled back and the glass sweeps over a list whose lines race up through it; as it settles,
// the tick is flicked across the glass again.
const css = `
.la-search-check .la-search-check__fx-row { opacity: 0; }
.la-search-check:hover .la-search-check__lens, .la-search-check.la-on .la-search-check__lens { animation: la-search-check-lens 0.96s both; }
.la-search-check:hover .la-search-check__fx-row, .la-search-check.la-on .la-search-check__fx-row { animation: la-search-check-fx-row 0.96s both; }
.la-search-check:hover .la-search-check__tick, .la-search-check.la-on .la-search-check__tick { animation: la-search-check-tick 0.96s both; }
@keyframes la-search-check-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.54% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.79% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17%, 100% { transform: none; }
}
@keyframes la-search-check-fx-row {
  0%, 5.21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .8); }
  56.25% { opacity: 1; transform: translateY(-31px); animation-timing-function: steps(1, end); }
  56.77%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12.6% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  59.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  86.46%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-check .la-search-check__lens, .la-search-check .la-search-check__fx-row, .la-search-check .la-search-check__tick { animation: none !important; } }
`

export function SearchCheckIcon({ size = 24, animate, className, ...props }: SearchCheckIconProps) {
  const id = `la-search-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-search-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <circle cx="11" cy="11" r="6.6" />
        </clipPath>
      </defs>
      <g className="la-search-check__lens">
        <g clipPath={`url(#${id}-glass)`}>
          <path className="la-search-check__fx-row" d="M7 21h8M7 25.5h5M7 30h8M7 34.5h6" />
        </g>
        <path className="la-search-check__tick" pathLength={1} d="m8 11 2 2 4-4" />
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchCheckIcon
