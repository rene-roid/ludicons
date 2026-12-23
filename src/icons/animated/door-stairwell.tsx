import type { SVGProps } from 'react'
import { useId } from 'react'

export interface DoorStairwellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hidden staircase: the steps slide away into the right-hand wall, top one first, leaving an empty doorway; then
// they shoot back out one after another from the bottom up, and the stairs are there again. The steps are clipped
// at the wall they go into.
const css = `
.la-door-stairwell:hover .la-door-stairwell__top, .la-door-stairwell.la-on .la-door-stairwell__top { animation: la-door-stairwell-step-top 1.1s both; }
.la-door-stairwell:hover .la-door-stairwell__mid, .la-door-stairwell.la-on .la-door-stairwell__mid { animation: la-door-stairwell-step-mid 1.1s both; }
.la-door-stairwell:hover .la-door-stairwell__low, .la-door-stairwell.la-on .la-door-stairwell__low { animation: la-door-stairwell-step-low 1.1s both; }
@keyframes la-door-stairwell-step-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18%, 68% { transform: translateX(5px); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-door-stairwell-step-mid {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24%, 55% { transform: translateX(8px); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-door-stairwell-step-low {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 42% { transform: translateX(11px); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  59%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-door-stairwell .la-door-stairwell__top, .la-door-stairwell .la-door-stairwell__mid, .la-door-stairwell .la-door-stairwell__low { animation: none !important; } }
`

export function DoorStairwellIcon({ size = 24, animate, className, ...props }: DoorStairwellIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <clipPath id={`${id}-door-stairwell-inside`}>
          <path d="M4 2h15v20H4z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-door-stairwell-inside)`}>
        <path className="la-door-stairwell__mid" d="M12 17v-3a1 1 0 0 1 1-1h6" />
        <path className="la-door-stairwell__low" d="M19 17h-9a1 1 0 0 0-1 1v3" />
        <path className="la-door-stairwell__top" d="M19 9h-3a1 1 0 0 0-1 1v3" />
      </g>
      <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
      <path d="M22 21H2" />
    </svg>
  )
}

export default DoorStairwellIcon
