import { useId, type SVGProps } from 'react'

export interface MonitorActivityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heart monitor: the trace winds back, then two heartbeats run across the screen like a live ECG, coming in from the left and out
// behind the right edge; the last one slows to a stop in its place.
// The next beats are copies parked to the left; a clip on the walls' centre lines hides whatever is off screen.
const css = `
.la-monitor-activity__fx-next { opacity: 0; }
.la-monitor-activity:hover .la-monitor-activity__trace, .la-monitor-activity.la-on .la-monitor-activity__trace { animation: la-monitor-activity-scroll 1.15s both; }
.la-monitor-activity:hover .la-monitor-activity__fx-next, .la-monitor-activity.la-on .la-monitor-activity__fx-next { animation: la-monitor-activity-next 1.15s steps(1, end) both; }
@keyframes la-monitor-activity-scroll {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  97% { transform: translateX(32px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-monitor-activity-next {
  0% { opacity: 1; }
  98%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-activity .la-monitor-activity__trace, .la-monitor-activity .la-monitor-activity__fx-next { animation: none !important; } }
`

export function MonitorActivityIcon({ size = 24, animate, className, ...props }: MonitorActivityIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-monitor-activity-screen-${uid}`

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
      className={`la-monitor-activity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect x="3" y="3" width="18" height="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="la-monitor-activity__trace">
          <path d="M18 10h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H6" />
          <path className="la-monitor-activity__fx-next" d="M2 10h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H-10" />
          <path className="la-monitor-activity__fx-next" d="M-14 10h-2.315a1 1 0 0 0-.932.64l-.787 2.034a.5.5 0 0 1-.932 0l-2.068-5.348a.5.5 0 0 0-.932 0l-.787 2.035a1 1 0 0 1-.932.639H-26" />
        </g>
      </g>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorActivityIcon
