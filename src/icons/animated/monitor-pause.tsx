import { type SVGProps } from 'react'

export interface MonitorPauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop here: the two bars stand open like a gate, and shut to their place in one firm move and stay there. As
// in pause.
const css = `
.la-monitor-pause:hover .la-monitor-pause__left, .la-monitor-pause.la-on .la-monitor-pause__left { animation: la-monitor-pause-left 0.8s both; }
.la-monitor-pause:hover .la-monitor-pause__right, .la-monitor-pause.la-on .la-monitor-pause__right { animation: la-monitor-pause-right 0.8s both; }
@keyframes la-monitor-pause-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-monitor-pause-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translateX(3.5px); animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  84%, 100% { transform: none; }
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
