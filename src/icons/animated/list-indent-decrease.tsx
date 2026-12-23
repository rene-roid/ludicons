import type { SVGProps } from 'react'

export interface ListIndentDecreaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Outdented: the middle row draws in with the chevron close behind it, then the chevron darts back to the left and yanks the
// row out to the margin again.
const css = `
.la-list-indent-decrease:hover .la-list-indent-decrease__chevron, .la-list-indent-decrease.la-on .la-list-indent-decrease__chevron { animation: la-list-indent-decrease-yank .95s linear both; }
.la-list-indent-decrease:hover .la-list-indent-decrease__row-2, .la-list-indent-decrease.la-on .la-list-indent-decrease__row-2 { animation: la-list-indent-decrease-outdent .95s linear both; }
@keyframes la-list-indent-decrease-yank {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 48% { transform: translateX(6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 70% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-list-indent-decrease-outdent {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 48% { stroke-dasharray: .4 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-list-indent-decrease .la-list-indent-decrease__chevron, .la-list-indent-decrease .la-list-indent-decrease__row-2 { animation: none !important; } }
`

export function ListIndentDecreaseIcon({ size = 24, animate, className, ...props }: ListIndentDecreaseIconProps) {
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
      className={`la-list-indent-decrease${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 5H11" />
      <path className="la-list-indent-decrease__row-2" pathLength={1} d="M21 12H11" />
      <path d="M21 19H11" />
      <path className="la-list-indent-decrease__chevron" d="m7 8-4 4 4 4" />
    </svg>
  )
}

export default ListIndentDecreaseIcon
