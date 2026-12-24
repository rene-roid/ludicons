import { useId, type SVGProps } from 'react'

export interface BriefcaseConveyorBeltIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The belt runs: the rollers turn over, the case is carried off at one end of the belt while the next one comes in at the other, and
// it stops exactly in its place. Cases and rollers are cut off at the ends of the belt.
const css = `
.la-briefcase-conveyor-belt__fx-next, .la-briefcase-conveyor-belt__fx-roller { opacity: 0; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__cases, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__cases { animation: la-briefcase-conveyor-belt-cases .88s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__rollers, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__rollers { animation: la-briefcase-conveyor-belt-rollers .88s both; }
.la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__fx-next, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__fx-next, .la-briefcase-conveyor-belt:hover .la-briefcase-conveyor-belt__fx-roller, .la-briefcase-conveyor-belt.la-on .la-briefcase-conveyor-belt__fx-roller { animation: la-briefcase-conveyor-belt-next .88s steps(1, end) both; }
@keyframes la-briefcase-conveyor-belt-cases {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  93.18% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  93.3%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-rollers {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  93.18% { transform: translateX(12px); animation-timing-function: steps(1, end); }
  93.3%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-next {
  0% { opacity: 1; }
  93.3%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__cases, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__rollers, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__fx-next, .la-briefcase-conveyor-belt .la-briefcase-conveyor-belt__fx-roller { animation: none !important; } }
`

export function BriefcaseConveyorBeltIcon({ size = 24, animate, className, ...props }: BriefcaseConveyorBeltIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <clipPath id={`la-briefcase-conveyor-belt-belt-${uid}`}>
          <path d="M2 0h20v19H2z" />
        </clipPath>
        <clipPath id={`la-briefcase-conveyor-belt-feet-${uid}`}>
          <path d="M4.5 20h15v4h-15z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-briefcase-conveyor-belt-feet-${uid})`}>
        <g className="la-briefcase-conveyor-belt__rollers">
          <path d="M10 20v2" />
          <path d="M14 20v2" />
          <path d="M18 20v2" />
          <path d="M6 20v2" />
          <path className="la-briefcase-conveyor-belt__fx-roller" d="M-6 20v2M-2 20v2M2 20v2" />
        </g>
      </g>
      <g clipPath={`url(#la-briefcase-conveyor-belt-belt-${uid})`}>
        <g className="la-briefcase-conveyor-belt__cases">
          <path d="M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
          <rect x="4" y="6" width="16" height="10" rx="2" />
          <g className="la-briefcase-conveyor-belt__fx-next" transform="translate(-23)">
            <path className="la-briefcase-conveyor-belt__fx-next-handle" d="M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
            <rect className="la-briefcase-conveyor-belt__fx-next-case" x="4" y="6" width="16" height="10" rx="2" />
          </g>
        </g>
      </g>
      <path d="M21 20H3" />
    </svg>
  )
}

export default BriefcaseConveyorBeltIcon
