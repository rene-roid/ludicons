import { useId, type SVGProps } from 'react'

export interface SquareActivityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the monitor: the heartbeat trace scrolls across the screen like an ECG. The beat on show runs off behind the right wall
// while the next one comes in from the left and stops in its place.
// The next beat is a copy parked one screen to the left; a clip on the walls' centre lines hides whatever is off screen.
const css = `
.la-square-activity .la-square-activity__fx-next { opacity: 0; }
.la-square-activity:hover .la-square-activity__trace, .la-square-activity.la-on .la-square-activity__trace { animation: la-square-activity-scroll 1.1s both; }
.la-square-activity:hover .la-square-activity__fx-next, .la-square-activity.la-on .la-square-activity__fx-next { animation: la-square-activity-next 1.1s steps(1, end) both; }
@keyframes la-square-activity-scroll {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  98% { transform: translateX(16px); animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; }
}
@keyframes la-square-activity-next {
  0% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-activity .la-square-activity__trace, .la-square-activity .la-square-activity__fx-next { animation: none !important; } }
`

export function SquareActivityIcon({ size = 24, animate, className, ...props }: SquareActivityIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-square-activity-screen-${uid}`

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
      className={`la-square-activity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect x="3" y="3" width="18" height="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="la-square-activity__trace">
          <path d="M17 12h-2l-2 5-2-10-2 5H7" />
          <path className="la-square-activity__fx-next" d="M1 12h-2l-2 5-2-10-2 5H-9" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareActivityIcon
