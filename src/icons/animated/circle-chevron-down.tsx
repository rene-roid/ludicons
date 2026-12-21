import type { SVGProps } from 'react'

export interface CircleChevronDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The chevron pulls back, then pushes in the direction it points.
const css = `
.la-circle-chevron-down .la-circle-chevron-down__v { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-chevron-down:hover .la-circle-chevron-down__v, .la-circle-chevron-down.la-on .la-circle-chevron-down__v { animation: la-circle-chevron-down-dash .64s ease-in-out both; }
@keyframes la-circle-chevron-down-dash {
  0%, 100% { transform: none; }
  25% { transform: translateY(-2px) scaleY(.88); }
  54% { transform: translateY(4px) scaleY(1.08); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevron-down .la-circle-chevron-down__v { animation: none !important; } }
`

export function CircleChevronDownIcon({ size = 24, animate, className, ...props }: CircleChevronDownIconProps) {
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
      className={`la-circle-chevron-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-chevron-down__v" d="m16 10-4 4-4-4" />
    </svg>
  )
}

export default CircleChevronDownIcon
