import type { SVGProps } from 'react'

export interface BriefcaseConveyorBeltIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The belt jerks into motion: it creeps back, then shoots forward so the case tips onto its back corner;
// the belt stops dead, the case pitches onto its front corner and drops flat.
const css = `
.la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__back { transform-box: view-box; transform-origin: 4px 16px; }
.la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__front { transform-box: view-box; transform-origin: 20px 16px; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__belt, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__belt { animation: la-briefcase-conveyor-belt-belt 1.2s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__back, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__back { animation: la-briefcase-conveyor-belt-back 1.2s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__front, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__front { animation: la-briefcase-conveyor-belt-front 1.2s both; }
@keyframes la-briefcase-conveyor-belt-belt {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 24% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 68% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-back {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 40% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-front {
  0%, 47% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 60% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__belt, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__back, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__front { animation: none !important; } }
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
      <path d="M21 20H3" />
      <g className="la-briefcase-conveyor-belt__belt">
        <path d="M10 20v2" />
        <path d="M14 20v2" />
        <path d="M18 20v2" />
        <path d="M6 20v2" />
        <g className="la-briefcase-conveyor-belt__back">
          <g className="la-briefcase-conveyor-belt__front">
            <path d="M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
            <rect x="4" y="6" width="16" height="10" rx="2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BriefcaseConveyorBeltIcon
