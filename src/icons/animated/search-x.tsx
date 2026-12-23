import type { SVGProps } from 'react'

export interface SearchXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hunting around: the magnifier sweeps to one side and to the other in a loop, swung by its handle, the glass
// empty; no results: the X is struck across it in two hard strokes and each one knocks the lens back.
const css = `
.la-search-x .la-search-x__swing { transform-box: view-box; transform-origin: 21px 21px; }
.la-search-x:hover .la-search-x__reach, .la-search-x.la-on .la-search-x__reach { animation: la-search-x-reach 1.15s both; }
.la-search-x:hover .la-search-x__swing, .la-search-x.la-on .la-search-x__swing { animation: la-search-x-swing 1.15s both; }
.la-search-x:hover .la-search-x__one, .la-search-x.la-on .la-search-x__one { animation: la-search-x-first 1.15s both; }
.la-search-x:hover .la-search-x__two, .la-search-x.la-on .la-search-x__two { animation: la-search-x-second 1.15s both; }
@keyframes la-search-x-reach {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translate(1.6px, 1.6px); animation-timing-function: ease-in-out; }
  17% { transform: none; animation-timing-function: ease-out; }
  28.5% { transform: translate(-1.6px, -1.6px); animation-timing-function: ease-in; }
  40% { transform: none; animation-timing-function: ease-out; }
  47% { transform: translate(1.4px, 1.4px); animation-timing-function: ease-in-out; }
  54% { transform: none; }
  56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { transform: translate(1.5px, 1.5px); animation-timing-function: ease-in-out; }
  67% { transform: translate(0.3px, 0.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 77% { transform: translate(1.8px, 1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-search-x-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-search-x-first {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  9.5% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-search-x-second {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  14.5% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  63% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-x .la-search-x__reach, .la-search-x .la-search-x__swing, .la-search-x .la-search-x__one, .la-search-x .la-search-x__two { animation: none !important; } }
`

export function SearchXIcon({ size = 24, animate, className, ...props }: SearchXIconProps) {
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
      <g className="la-search-x__reach">
        <g className="la-search-x__swing">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <path className="la-search-x__one" pathLength={1} d="m13.5 8.5-5 5" />
          <path className="la-search-x__two" pathLength={1} d="m8.5 8.5 5 5" />
        </g>
      </g>
    </svg>
  )
}

export default SearchXIcon
