import type { SVGProps } from 'react'

export interface ChevronUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The chevron pulls back, then pushes in the direction it points.
const css = `
.la-chevron-up .la-chevron-up__v { transform-box: view-box; transform-origin: 12px 12px; }
.la-chevron-up:hover .la-chevron-up__v, .la-chevron-up.la-on .la-chevron-up__v { animation: la-chevron-up-dash .64s ease-in-out both; }
@keyframes la-chevron-up-dash {
  0%, 100% { transform: none; }
  25% { transform: translateY(2px) scaleY(.88); }
  54% { transform: translateY(-4px) scaleY(1.08); }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-up .la-chevron-up__v { animation: none !important; } }
`

export function ChevronUpIcon({ size = 24, animate, className, ...props }: ChevronUpIconProps) {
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
      className={`la-chevron-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-up__v" d="m18 15-6-6-6 6" />
    </svg>
  )
}

export default ChevronUpIcon
