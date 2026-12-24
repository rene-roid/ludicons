import { type SVGProps, useId } from 'react'

export interface DoorStairwellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One flight up: the stairs fill in solid step by step from the bottom to the top, and clear again step by step on the
// way down.
const css = `
.la-door-stairwell .la-door-stairwell__fx-level { opacity: 0; }
.la-door-stairwell:hover .la-door-stairwell__fx-level, .la-door-stairwell.la-on .la-door-stairwell__fx-level { animation: la-door-stairwell-fx-level 1.15s both; }
@keyframes la-door-stairwell-fx-level {
  0% { opacity: 1; transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.17%, 16.52% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.83%, 32.17% { opacity: 1; transform: translateY(-8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.48%, 55.65% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.09%, 69.57% { opacity: 1; transform: translateY(-8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 83.48% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { opacity: 1; transform: translateY(0px); animation-timing-function: steps(1, end); }
  95.74%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-stairwell .la-door-stairwell__fx-level { animation: none !important; } }
`

export function DoorStairwellIcon({ size = 24, animate, className, ...props }: DoorStairwellIconProps) {
  const id = `la-door-stairwell-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-door-stairwell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-stairs`}><path d="M9 21v-3a1 1 0 0 1 1-1h2v-3a1 1 0 0 1 1-1h2v-3a1 1 0 0 1 1-1h3v12z" /></clipPath>
      </defs>
      <path d="M12 17v-3a1 1 0 0 1 1-1h6" />
      <path d="M19 17h-9a1 1 0 0 0-1 1v3" />
      <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M19 9h-3a1 1 0 0 0-1 1v3" />
      <path d="M22 21H2" />
      <g clipPath={`url(#${id}-stairs)`}>
        <path className="la-door-stairwell__fx-level" d="M8 21h12v13H8z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default DoorStairwellIcon
