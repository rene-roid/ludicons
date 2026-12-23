import type { SVGProps } from 'react'

export interface ListChecksIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked off one by one: the checks' long strokes and the rows are drawn back, then the first check flicks and its flick
// shoots its row out, the next row follows, and the second check does the same for the last row.
const css = `
.la-list-checks:hover .la-list-checks__check-1, .la-list-checks.la-on .la-list-checks__check-1 { animation: la-list-checks-tick-1 1s linear both; }
.la-list-checks:hover .la-list-checks__row-1, .la-list-checks.la-on .la-list-checks__row-1 { animation: la-list-checks-shoot-1 1s linear both; }
.la-list-checks:hover .la-list-checks__row-2, .la-list-checks.la-on .la-list-checks__row-2 { animation: la-list-checks-shoot-2 1s linear both; }
.la-list-checks:hover .la-list-checks__check-2, .la-list-checks.la-on .la-list-checks__check-2 { animation: la-list-checks-tick-2 1s linear both; }
.la-list-checks:hover .la-list-checks__row-3, .la-list-checks.la-on .la-list-checks__row-3 { animation: la-list-checks-shoot-3 1s linear both; }
@keyframes la-list-checks-tick-1 {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 39% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  67%, 100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-list-checks-shoot-1 {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 43% { stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  76%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-checks-shoot-2 {
  0%, 3% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33%, 54% { stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  87%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-checks-tick-2 {
  0%, 3% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33%, 62% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  90%, 100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-list-checks-shoot-3 {
  0%, 6% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 66% { stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  99%, 100% { stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-list-checks .la-list-checks__check-1, .la-list-checks .la-list-checks__row-1, .la-list-checks .la-list-checks__row-2, .la-list-checks .la-list-checks__check-2, .la-list-checks .la-list-checks__row-3 { animation: none !important; } }
`

export function ListChecksIcon({ size = 24, animate, className, ...props }: ListChecksIconProps) {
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
      className={`la-list-checks${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-checks__row-1" pathLength={1} d="M13 5h8" />
      <path className="la-list-checks__row-2" pathLength={1} d="M13 12h8" />
      <path className="la-list-checks__row-3" pathLength={1} d="M13 19h8" />
      <path className="la-list-checks__check-2" pathLength={1} d="m3 17 2 2 4-4" />
      <path className="la-list-checks__check-1" pathLength={1} d="m3 7 2 2 4-4" />
    </svg>
  )
}

export default ListChecksIcon
