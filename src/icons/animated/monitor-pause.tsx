import { useId, type SVGProps } from 'react'

export interface MonitorPauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing, then paused: the bars race across the screen, pair after pair, and stop dead; the sudden halt pitches the screen forward
// on its stand, and it eases back upright.
// The following pairs are copies parked to the left; a clip on the walls' centre lines hides whatever is off screen.
const css = `
.la-monitor-pause__screen { transform-box: view-box; transform-origin: 12px 17px; }
.la-monitor-pause__fx-more { opacity: 0; }
.la-monitor-pause:hover .la-monitor-pause__screen, .la-monitor-pause.la-on .la-monitor-pause__screen { animation: la-monitor-pause-pitch 1.1s both; }
.la-monitor-pause:hover .la-monitor-pause__reel, .la-monitor-pause.la-on .la-monitor-pause__reel { animation: la-monitor-pause-run 1.1s both; }
.la-monitor-pause:hover .la-monitor-pause__fx-more, .la-monitor-pause.la-on .la-monitor-pause__fx-more { animation: la-monitor-pause-more 1.1s steps(1, end) both; }
@keyframes la-monitor-pause-pitch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: rotate(-3deg); animation-timing-function: linear; }
  50% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: rotate(4.5deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-monitor-pause-run {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  50% { transform: translateX(26px); animation-timing-function: steps(1, end); }
  51%, 100% { transform: none; }
}
@keyframes la-monitor-pause-more {
  0% { opacity: 1; }
  51%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-pause .la-monitor-pause__screen, .la-monitor-pause .la-monitor-pause__reel, .la-monitor-pause .la-monitor-pause__fx-more { animation: none !important; } }
`

export function MonitorPauseIcon({ size = 24, animate, className, ...props }: MonitorPauseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-monitor-pause-screen-${uid}`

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
      className={`la-monitor-pause${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect x="3" y="3" width="18" height="14" />
        </clipPath>
      </defs>
      <g className="la-monitor-pause__screen">
        <g clipPath={`url(#${clipId})`}>
          <g className="la-monitor-pause__reel">
            <path d="M10 13V7" />
            <path d="M14 13V7" />
            <path className="la-monitor-pause__fx-more" d="M-3 13V7M1 13V7M-16 13V7M-12 13V7" />
          </g>
        </g>
        <rect width="20" height="14" x="2" y="3" rx="2" />
      </g>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorPauseIcon
