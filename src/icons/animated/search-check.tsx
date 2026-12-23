import type { SVGProps } from 'react'

export interface SearchCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hunting around: the magnifier sweeps to one side and to the other in a loop, swung by its handle, while the
// tick draws back; found: the long stroke flicks out and the lens jolts.
const css = `
.la-search-check .la-search-check__swing { transform-box: view-box; transform-origin: 21px 21px; }
.la-search-check:hover .la-search-check__reach, .la-search-check.la-on .la-search-check__reach { animation: la-search-check-reach 1.15s both; }
.la-search-check:hover .la-search-check__swing, .la-search-check.la-on .la-search-check__swing { animation: la-search-check-swing 1.15s both; }
.la-search-check:hover .la-search-check__tick, .la-search-check.la-on .la-search-check__tick { animation: la-search-check-tick 1.15s both; }
@keyframes la-search-check-reach {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translate(1.6px, 1.6px); animation-timing-function: ease-in-out; }
  17% { transform: none; animation-timing-function: ease-out; }
  28.5% { transform: translate(-1.6px, -1.6px); animation-timing-function: ease-in; }
  40% { transform: none; animation-timing-function: ease-out; }
  47% { transform: translate(1.4px, 1.4px); animation-timing-function: ease-in-out; }
  54% { transform: none; }
  61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 70% { transform: translate(1.7px, 1.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-search-check-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-search-check-tick {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  14%, 55% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.44; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-check .la-search-check__reach, .la-search-check .la-search-check__swing, .la-search-check .la-search-check__tick { animation: none !important; } }
`

export function SearchCheckIcon({ size = 24, animate, className, ...props }: SearchCheckIconProps) {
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
      <g className="la-search-check__reach">
        <g className="la-search-check__swing">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <path className="la-search-check__tick" pathLength={1} d="m8 11 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default SearchCheckIcon
