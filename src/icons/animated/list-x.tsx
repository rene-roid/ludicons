import { type SVGProps } from 'react'

export interface ListXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken off the list: the X runs along the middle row and wipes it out, then goes back to its place and leaves an
// empty line, which is written again.
const css = `
.la-list-x:hover .la-list-x__x, .la-list-x.la-on .la-list-x__x { animation: la-list-x-x 0.95s both; }
.la-list-x:hover .la-list-x__row, .la-list-x.la-on .la-list-x__row { animation: la-list-x-row 0.95s both; }
@keyframes la-list-x-x {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.89%, 47.37% { transform: translate(-11px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.21%, 100% { transform: none; }
}
@keyframes la-list-x-row {
  0%, 7.37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  34.84% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  58.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-x .la-list-x__x, .la-list-x .la-list-x__row { animation: none !important; } }
`

export function ListXIcon({ size = 24, animate, className, ...props }: ListXIconProps) {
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
      className={`la-list-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 5H3" />
      <path className="la-list-x__row" pathLength={1} d="M11 12H3" />
      <path d="M16 19H3" />
      <g className="la-list-x__x">
        <path d="m15.5 9.5 5 5" />
        <path d="m20.5 9.5-5 5" />
      </g>
    </svg>
  )
}

export default ListXIcon
