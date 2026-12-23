import type { SVGProps } from 'react'

export interface ListCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Worked through to the end: the rows are reeled in to stubs and shoot out again one by one down the list; the last one
// runs into the check, whose long stroke flicks out: all done.
const css = `
.la-list-check:hover .la-list-check__row-1, .la-list-check.la-on .la-list-check__row-1 { animation: la-list-check-shoot-1 1s linear both; }
.la-list-check:hover .la-list-check__row-2, .la-list-check.la-on .la-list-check__row-2 { animation: la-list-check-shoot-2 1s linear both; }
.la-list-check:hover .la-list-check__row-3, .la-list-check.la-on .la-list-check__row-3 { animation: la-list-check-shoot-3 1s linear both; }
.la-list-check:hover .la-list-check__ram, .la-list-check.la-on .la-list-check__ram { animation: la-list-check-ram 1s linear both; }
.la-list-check:hover .la-list-check__check, .la-list-check.la-on .la-list-check__check { animation: la-list-check-tick 1s linear both; }
@keyframes la-list-check-shoot-1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 42% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.85; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  75%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-check-shoot-2 {
  0%, 3% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33%, 54% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.85; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  87%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-check-shoot-3 {
  0%, 6% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 66% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.75; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  99%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-list-check-tick {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 71% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  99%, 100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-list-check-ram {
  0%, 66% { transform: none; animation-timing-function: ease-out; }
  74% { transform: translateX(2px); animation-timing-function: ease-out; }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-check .la-list-check__row-1, .la-list-check .la-list-check__row-2, .la-list-check .la-list-check__row-3, .la-list-check .la-list-check__ram, .la-list-check .la-list-check__check { animation: none !important; } }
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
      <g className="la-list-check__ram">
        <path className="la-list-check__row-3" pathLength={1} d="M11 19H3" />
      </g>
      <path className="la-list-check__check" pathLength={1} d="m15 18 2 2 4-4" />
    </svg>
  )
}

export default ListCheckIcon
