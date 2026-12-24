import { type SVGProps } from 'react'

export interface SearchPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added to the search: the plus gives a quarter turn, click, click, click, and with each click another line is
// written into the glass; the three of them hold for a beat and run out again.
const css = `
.la-search-plus .la-search-plus__fx-one, .la-search-plus .la-search-plus__fx-two, .la-search-plus .la-search-plus__fx-three { opacity: 0; }
.la-search-plus .la-search-plus__plus { transform-box: view-box; transform-origin: 18px 6px; }
.la-search-plus:hover .la-search-plus__plus, .la-search-plus.la-on .la-search-plus__plus { animation: la-search-plus-turn 1s both; }
.la-search-plus:hover .la-search-plus__fx-one, .la-search-plus.la-on .la-search-plus__fx-one { animation: la-search-plus-one 1s both; }
.la-search-plus:hover .la-search-plus__fx-two, .la-search-plus.la-on .la-search-plus__fx-two { animation: la-search-plus-two 1s both; }
.la-search-plus:hover .la-search-plus__fx-three, .la-search-plus.la-on .la-search-plus__fx-three { animation: la-search-plus-three 1s both; }
@keyframes la-search-plus-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 26% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39%, 45% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58% { transform: rotate(270deg); animation-timing-function: steps(1, end); }
  58.5%, 100% { transform: none; }
}
@keyframes la-search-plus-one {
  0% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: .1 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 74% { opacity: 1; stroke-dasharray: 9 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { opacity: 1; stroke-dasharray: 9 20; stroke-dashoffset: -9; animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: 0; }
}
@keyframes la-search-plus-two {
  0% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: .1 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 77% { opacity: 1; stroke-dasharray: 9 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; stroke-dasharray: 9 20; stroke-dashoffset: -9; animation-timing-function: steps(1, end); }
  90.5%, 100% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: 0; }
}
@keyframes la-search-plus-three {
  0% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: .1 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67%, 80% { opacity: 1; stroke-dasharray: 9 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93% { opacity: 1; stroke-dasharray: 9 20; stroke-dashoffset: -9; animation-timing-function: steps(1, end); }
  93.5%, 100% { opacity: 0; stroke-dasharray: .1 20; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-plus .la-search-plus__plus, .la-search-plus .la-search-plus__fx-one, .la-search-plus .la-search-plus__fx-two, .la-search-plus .la-search-plus__fx-three { animation: none !important; } }
`

export function SearchPlusIcon({ size = 24, animate, className, ...props }: SearchPlusIconProps) {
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
      className={`la-search-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-search-plus__plus">
        <path d="M15 6h6" />
        <path d="M18 3v6" />
      </g>
      <path d="M18.766 12.926a8 8 0 1 1-6.519-9.828" />
      <path d="m21 21-4.34-4.34" />
      <path className="la-search-plus__fx-one" d="M7 7.6h4" />
      <path className="la-search-plus__fx-two" d="M7 11.4h7.4" />
      <path className="la-search-plus__fx-three" d="M7 15.2h5.4" />
    </svg>
  )
}

export default SearchPlusIcon
