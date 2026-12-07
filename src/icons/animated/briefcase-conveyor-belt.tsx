import type { SVGProps } from 'react'

export interface BriefcaseConveyorBeltIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Baggage belt: the belt starts up and carries the case along to the right, the rollers under the belt riding
// along with it (they stay under the belt, so none has to go round its ends); it stops, then runs back the other
// way and brings the case home, easing to a stop where it started.
const css = `
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__case, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__case { animation: la-briefcase-conveyor-belt-ride 1.2s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__rollers, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__rollers { animation: la-briefcase-conveyor-belt-ride 1.2s both; }
@keyframes la-briefcase-conveyor-belt-ride {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  38%, 50% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__case, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__rollers { animation: none !important; } }
`

export function BriefcaseConveyorBeltIcon({ size = 24, animate, className, ...props }: BriefcaseConveyorBeltIconProps) {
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
      className={`la-briefcase-conveyor-belt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-briefcase-conveyor-belt__rollers">
        <path d="M6 20v2" />
        <path d="M10 20v2" />
        <path d="M14 20v2" />
        <path d="M18 20v2" />
      </g>
      <path d="M21 20H3" />
      <g className="la-briefcase-conveyor-belt__case">
        <path d="M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
        <rect x="4" y="6" width="16" height="10" rx="2" />
      </g>
    </svg>
  )
}

export default BriefcaseConveyorBeltIcon
