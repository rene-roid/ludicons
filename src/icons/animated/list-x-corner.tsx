import type { SVGProps } from 'react'

export interface ListXCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck off the end: the X swings back and slams into the last row, knocking it clean off the list; the two rows
// above drop down a place each, and a fresh one shoots in at the top.
const css = `
.la-list-x-corner .la-list-x-corner__x { transform-box: view-box; transform-origin: 17.5px 18.5px; }
.la-list-x-corner:hover .la-list-x-corner__x, .la-list-x-corner.la-on .la-list-x-corner__x { animation: la-list-x-corner-x 1.08s both; }
.la-list-x-corner:hover .la-list-x-corner__row-3, .la-list-x-corner.la-on .la-list-x-corner__row-3 { animation: la-list-x-corner-row-3 1.08s both; }
.la-list-x-corner:hover .la-list-x-corner__row-2, .la-list-x-corner.la-on .la-list-x-corner__row-2 { animation: la-list-x-corner-row-2 1.08s both; }
.la-list-x-corner:hover .la-list-x-corner__row-1, .la-list-x-corner.la-on .la-list-x-corner__row-1 { animation: la-list-x-corner-row-1 1.08s both; }
@keyframes la-list-x-corner-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.81%, 17.59% { transform: translate(1.8px, -1px) rotate(28deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 30.56% { transform: translate(-2px, 0px) rotate(-12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.85%, 100% { transform: none; }
}
@keyframes la-list-x-corner-row-3 {
  0%, 23.61% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  31.48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  31.85% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.11%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-x-corner-row-2 {
  0%, 32.41% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  50% { transform: translateY(7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.346; animation-timing-function: steps(1, end); }
  61.11%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-list-x-corner-row-1 {
  0%, 38.89% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  56.48% { opacity: 1; transform: translateY(7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.11% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.93; animation-timing-function: steps(1, end); }
  62.96% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.93; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  92.59%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-x-corner .la-list-x-corner__x, .la-list-x-corner .la-list-x-corner__row-3, .la-list-x-corner .la-list-x-corner__row-2, .la-list-x-corner .la-list-x-corner__row-1 { animation: none !important; } }
`

export function ListXCornerIcon({ size = 24, animate, className, ...props }: ListXCornerIconProps) {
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
      className={`la-list-x-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-list-x-corner__x">
        <path d="m15 16 5 5" />
        <path d="m20 16-5 5" />
      </g>
      <path className="la-list-x-corner__row-2" pathLength={1} d="M16 12H3" />
      <path className="la-list-x-corner__row-1" pathLength={1} d="M16 5H3" />
      <path className="la-list-x-corner__row-3" pathLength={1} d="M3 19h8.5" />
    </svg>
  )
}

export default ListXCornerIcon
