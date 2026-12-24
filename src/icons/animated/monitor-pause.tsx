import type { SVGProps } from 'react'

export interface MonitorPauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running, then paused, as in pause: the two bars pump up and down against each other like pistons, then stop
// dead side by side, level and bold, before they slim down again.
const css = `
.la-monitor-pause:hover .la-monitor-pause__left, .la-monitor-pause.la-on .la-monitor-pause__left { animation: la-monitor-pause-left .95s both; }
.la-monitor-pause:hover .la-monitor-pause__right, .la-monitor-pause.la-on .la-monitor-pause__right { animation: la-monitor-pause-right .95s both; }
@keyframes la-monitor-pause-left {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.79% { transform: translateY(-1.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.68% { transform: translateY(1.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.53% { transform: translateY(-1.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 77.89% { transform: translateX(-1px); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-monitor-pause-right {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.79% { transform: translateY(1.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.68% { transform: translateY(-1.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.53% { transform: translateY(1.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 77.89% { transform: translateX(1px); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-pause .la-monitor-pause__left, .la-monitor-pause .la-monitor-pause__right { animation: none !important; } }
`

export function MonitorPauseIcon({ size = 24, animate, className, ...props }: MonitorPauseIconProps) {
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
      <path className="la-monitor-pause__left" d="M10 13V7" />
      <path className="la-monitor-pause__right" d="M14 13V7" />
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorPauseIcon
