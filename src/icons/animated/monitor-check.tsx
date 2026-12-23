import type { SVGProps } from 'react'

export interface MonitorCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Installed: the tick is wound back to its first point, a progress bar runs across the screen from there until it is
// full, and it snaps into the tick, which flicks out as the monitor takes the click.
const css = `
.la-monitor-check .la-monitor-check__fx-bar { opacity: 0; }
.la-monitor-check:hover .la-monitor-check__screen, .la-monitor-check.la-on .la-monitor-check__screen { animation: la-monitor-check-click 1.15s both; }
.la-monitor-check:hover .la-monitor-check__tick, .la-monitor-check.la-on .la-monitor-check__tick { animation: la-monitor-check-tick 1.15s both; }
.la-monitor-check:hover .la-monitor-check__fx-bar, .la-monitor-check.la-on .la-monitor-check__fx-bar { animation: la-monitor-check-load 1.15s both; }
@keyframes la-monitor-check-click {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-monitor-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.9% { opacity: 1; stroke-dasharray: .25 2.1; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: .25 2.1; animation-timing-function: steps(1, end); }
  57% { opacity: 1; stroke-dasharray: .25 2.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-monitor-check-load {
  0%, 12.9% { opacity: 0; stroke-dasharray: 2.6 30; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 1; stroke-dasharray: 2.6 30; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  24%, 28% { opacity: 1; stroke-dasharray: 5 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 52% { opacity: 1; stroke-dasharray: 11 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57% { opacity: 1; stroke-dasharray: 3 30; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  57.1%, 100% { opacity: 0; stroke-dasharray: 3 30; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-check .la-monitor-check__screen, .la-monitor-check .la-monitor-check__tick, .la-monitor-check .la-monitor-check__fx-bar { animation: none !important; } }
`

export function MonitorCheckIcon({ size = 24, animate, className, ...props }: MonitorCheckIconProps) {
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
      className={`la-monitor-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-monitor-check__screen">
        <path className="la-monitor-check__tick" pathLength={1} d="m9 10 2 2 4-4" />
        <path className="la-monitor-check__fx-bar" strokeWidth={3} d="M6.7 10h10.6" />
        <rect width="20" height="14" x="2" y="3" rx="2" />
      </g>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorCheckIcon
