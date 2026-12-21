import type { SVGProps } from 'react'

export interface ChevronDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The chevron pulls back, then pushes in the direction it points.
const css = `
.la-chevron-down .la-chevron-down__v { transform-box: view-box; transform-origin: 12px 12px; }
.la-chevron-down:hover .la-chevron-down__v, .la-chevron-down.la-on .la-chevron-down__v { animation: la-chevron-down-dash .64s ease-in-out both; }
@keyframes la-chevron-down-dash {
  0%, 100% { transform: none; }
  25% { transform: translateY(-2px) scaleY(.88); }
  54% { transform: translateY(4px) scaleY(1.08); }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-down .la-chevron-down__v { animation: none !important; } }
`

export function ChevronDownIcon({ size = 24, animate, className, ...props }: ChevronDownIconProps) {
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
      className={`la-chevron-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-down__v" d="m6 9 6 6 6-6" />
    </svg>
  )
}

export default ChevronDownIcon
