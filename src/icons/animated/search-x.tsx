import { type SVGProps, useId } from 'react'

export interface SearchXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No match: the x is pulled out and the glass sweeps over a list whose lines race up through it; as it settles,
// the x is struck again with two strokes.
const css = `
.la-search-x .la-search-x__fx-row { opacity: 0; }
.la-search-x:hover .la-search-x__lens, .la-search-x.la-on .la-search-x__lens { animation: la-search-x-lens 0.96s both; }
.la-search-x:hover .la-search-x__fx-row, .la-search-x.la-on .la-search-x__fx-row { animation: la-search-x-fx-row 0.96s both; }
.la-search-x:hover .la-search-x__one, .la-search-x.la-on .la-search-x__one { animation: la-search-x-one 0.96s both; }
.la-search-x:hover .la-search-x__two, .la-search-x.la-on .la-search-x__two { animation: la-search-x-two 0.96s both; }
@keyframes la-search-x-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.54% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.79% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17%, 100% { transform: none; }
}
@keyframes la-search-x-fx-row {
  0%, 5.21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .8); }
  56.25% { opacity: 1; transform: translateY(-31px); animation-timing-function: steps(1, end); }
  56.77%, 100% { opacity: 0; transform: none; }
}
@keyframes la-search-x-one {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  11.46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  11.56% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  57.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  75%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-search-x-two {
  0%, 3.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  13.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  13.65% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  69.79% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88.54%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-x .la-search-x__lens, .la-search-x .la-search-x__fx-row, .la-search-x .la-search-x__one, .la-search-x .la-search-x__two { animation: none !important; } }
`

export function SearchXIcon({ size = 24, animate, className, ...props }: SearchXIconProps) {
  const id = `la-search-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-search-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <circle cx="11" cy="11" r="6.6" />
        </clipPath>
      </defs>
      <g className="la-search-x__lens">
        <g clipPath={`url(#${id}-glass)`}>
          <path className="la-search-x__fx-row" d="M7 21h8M7 25.5h5M7 30h8M7 34.5h6" />
        </g>
        <path className="la-search-x__one" pathLength={1} d="m13.5 8.5-5 5" />
        <path className="la-search-x__two" pathLength={1} d="m8.5 8.5 5 5" />
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
  )
}

export default SearchXIcon
