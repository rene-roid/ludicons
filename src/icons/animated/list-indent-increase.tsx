import type { SVGProps } from 'react'

export interface ListIndentIncreaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Indented: the chevron backs off, then rams the middle row and shoves it in from the left; the row stays indented for a
// beat before both ease back.
const css = `
.la-list-indent-increase:hover .la-list-indent-increase__chevron, .la-list-indent-increase.la-on .la-list-indent-increase__chevron { animation: la-list-indent-increase-ram .95s linear both; }
.la-list-indent-increase:hover .la-list-indent-increase__row-2, .la-list-indent-increase.la-on .la-list-indent-increase__row-2 { animation: la-list-indent-increase-indent .95s linear both; }
@keyframes la-list-indent-increase-ram {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 54% { transform: translateX(6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-list-indent-increase-indent {
  0%, 27% { stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  36%, 54% { stroke-dasharray: .4 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88%, 100% { stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-list-indent-increase .la-list-indent-increase__chevron, .la-list-indent-increase .la-list-indent-increase__row-2 { animation: none !important; } }
`

export function ListIndentIncreaseIcon({ size = 24, animate, className, ...props }: ListIndentIncreaseIconProps) {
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
      className={`la-list-indent-increase${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 5H11" />
      <path className="la-list-indent-increase__row-2" pathLength={1} d="M21 12H11" />
      <path d="M21 19H11" />
      <path className="la-list-indent-increase__chevron" d="m3 8 4 4-4 4" />
    </svg>
  )
}

export default ListIndentIncreaseIcon
