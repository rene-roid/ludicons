import type { SVGProps } from 'react'

export interface ListCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked off: the tick's long stroke and the rows are drawn back, then the tick flicks and its flick shoots its own row out
// again, bold, and after it the next one up and the first, like list-checks.
const css = `
.la-list-check:hover .la-list-check__check, .la-list-check.la-on .la-list-check__check { animation: la-list-check-check 0.95s both; }
.la-list-check:hover .la-list-check__row-3, .la-list-check.la-on .la-list-check__row-3 { animation: la-list-check-row-3 0.95s both; }
.la-list-check:hover .la-list-check__row-2, .la-list-check.la-on .la-list-check__row-2 { animation: la-list-check-row-2 0.95s both; }
.la-list-check:hover .la-list-check__row-1, .la-list-check.la-on .la-list-check__row-1 { animation: la-list-check-row-1 0.95s both; }
@keyframes la-list-check-check {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.105%, 28.421% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: .5; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.263% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.368%, 100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-list-check-row-3 {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.053%, 34.737% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.85; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.632% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.632%, 100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-list-check-row-2 {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.158%, 46.316% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.85; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.211% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.211%, 100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-list-check-row-1 {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.263%, 57.895% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.85; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.789% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.789%, 100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-list-check .la-list-check__check, .la-list-check .la-list-check__row-3, .la-list-check .la-list-check__row-2, .la-list-check .la-list-check__row-1 { animation: none !important; } }
`

export function ListCheckIcon({ size = 24, animate, className, ...props }: ListCheckIconProps) {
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
      className={`la-list-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-check__row-1" pathLength={1} d="M16 5H3" />
      <path className="la-list-check__row-2" pathLength={1} d="M16 12H3" />
      <path className="la-list-check__row-3" pathLength={1} d="M11 19H3" />
      <path className="la-list-check__check" pathLength={1} d="m15 18 2 2 4-4" />
    </svg>
  )
}

export default ListCheckIcon
