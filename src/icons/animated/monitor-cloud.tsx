import { useId, type SVGProps } from 'react'

export interface MonitorCloudIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weather passing: the cloud leans back, then sails off across the screen and out behind the right edge while the next one follows
// it in from the left and stops in its place.
// The next cloud is a copy parked one screen to the left; a clip on the walls' centre lines hides whatever is off screen.
const css = `
.la-monitor-cloud__fx-next { opacity: 0; }
.la-monitor-cloud:hover .la-monitor-cloud__sky, .la-monitor-cloud.la-on .la-monitor-cloud__sky { animation: la-monitor-cloud-sail 1.15s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-next, .la-monitor-cloud.la-on .la-monitor-cloud__fx-next { animation: la-monitor-cloud-next 1.15s steps(1, end) both; }
@keyframes la-monitor-cloud-sail {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96% { transform: translateX(18px); animation-timing-function: steps(1, end); }
  97%, 100% { transform: none; }
}
@keyframes la-monitor-cloud-next {
  0% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cloud .la-monitor-cloud__sky, .la-monitor-cloud .la-monitor-cloud__fx-next { animation: none !important; } }
`

export function MonitorCloudIcon({ size = 24, animate, className, ...props }: MonitorCloudIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-monitor-cloud-screen-${uid}`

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
      className={`la-monitor-cloud${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect x="3" y="3" width="18" height="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="la-monitor-cloud__sky">
          <path d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
          <path className="la-monitor-cloud__fx-next" d="M-7 13a3 3 0 1 1 2.83-4H-4a2 2 0 0 1 0 4z" />
        </g>
      </g>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorCloudIcon
