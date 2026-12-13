import type { SVGProps } from 'react'

export interface ChevronDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The dropdown opens: the chevron is clicked, dipping a hair the way it points, then swings round half a turn to point
// up while the menu is open, holds, and swings back down as it closes.
// The chevron's box is centred on (12, 12), so the half turn lands exactly in its own place, pointing up.
const css = `
.la-chevron-down .la-chevron-down__v { transform-box: view-box; transform-origin: 12px 12px; }
.la-chevron-down:hover .la-chevron-down__v, .la-chevron-down.la-on .la-chevron-down__v { animation: la-chevron-down-toggle 1s both; }
@keyframes la-chevron-down-toggle {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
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
