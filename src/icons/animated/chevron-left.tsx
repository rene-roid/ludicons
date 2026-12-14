import type { SVGProps } from 'react'

export interface ChevronLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tree row opens: chevron-right mirrored. The chevron winds back a little, then turns a quarter turn anticlockwise to
// point down while the row is expanded, holds, and turns back as it collapses.
// The chevron's box is centred on (12, 12), so the quarter turn lands exactly on chevron-down.
const css = `
.la-chevron-left .la-chevron-left__v { transform-box: view-box; transform-origin: 12px 12px; }
.la-chevron-left:hover .la-chevron-left__v, .la-chevron-left.la-on .la-chevron-left__v { animation: la-chevron-left-toggle 1s both; }
@keyframes la-chevron-left-toggle {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-left .la-chevron-left__v { animation: none !important; } }
`

export function ChevronLeftIcon({ size = 24, animate, className, ...props }: ChevronLeftIconProps) {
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
      className={`la-chevron-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-left__v" d="m15 18-6-6 6-6" />
    </svg>
  )
}

export default ChevronLeftIcon
