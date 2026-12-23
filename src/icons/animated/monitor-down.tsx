import { useId, type SVGProps } from 'react'

export interface MonitorDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloaded: the arrow winds up, plunges out through the floor of the screen, knocking the monitor down a pixel, and the next one
// comes in from the top and stops in its place. A clip on the walls' centre lines hides the arrow outside the screen.
const css = `
.la-monitor-down:hover .la-monitor-down__set, .la-monitor-down.la-on .la-monitor-down__set { animation: la-monitor-down-press 1.05s steps(1, end) both; }
.la-monitor-down:hover .la-monitor-down__arrow, .la-monitor-down.la-on .la-monitor-down__arrow { animation: la-monitor-down-plunge 1.05s both; }
@keyframes la-monitor-down-press {
  0% { transform: none; }
  38% { transform: translateY(1px); }
  54%, 100% { transform: none; }
}
@keyframes la-monitor-down-plunge {
  0%, 6% { transform: none; animation-timing-function: ease-in-out; }
  25% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  46.1% { transform: translateY(-11px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-down .la-monitor-down__set, .la-monitor-down .la-monitor-down__arrow { animation: none !important; } }
`

export function MonitorDownIcon({ size = 24, animate, className, ...props }: MonitorDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-monitor-down-screen-${uid}`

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
      className={`la-monitor-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect x="3" y="3" width="18" height="14" />
        </clipPath>
      </defs>
      <g className="la-monitor-down__set">
        <g clipPath={`url(#${clipId})`}>
          <g className="la-monitor-down__arrow">
            <path d="M12 13V7" />
            <path d="m15 10-3 3-3-3" />
          </g>
        </g>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorDownIcon
