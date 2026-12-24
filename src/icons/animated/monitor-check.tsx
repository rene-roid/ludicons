import { type SVGProps } from 'react'

export interface MonitorCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Connected, as in monitor-x: the tick is drawn back and flicked across the screen big and bold, down, with a
// knock the monitor feels, and up; it holds for a beat, then eases back to its size.
const css = `
.la-monitor-check .la-monitor-check__tick { transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-check:hover .la-monitor-check__flick, .la-monitor-check.la-on .la-monitor-check__flick { animation: la-monitor-check-flick 0.95s both; }
.la-monitor-check:hover .la-monitor-check__tick, .la-monitor-check.la-on .la-monitor-check__tick { animation: la-monitor-check-size 0.95s both; }
.la-monitor-check:hover .la-monitor-check__monitor, .la-monitor-check.la-on .la-monitor-check__monitor { animation: la-monitor-check-knock 0.95s both; }
@keyframes la-monitor-check-flick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  12.74% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  22.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.64; animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  44.21%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-check-size {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.84% { transform: scale(1.65); animation-timing-function: linear; }
  68.42% { transform: scale(1.65); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-monitor-check-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  28.95% { transform: translate(0px, 1px); animation-timing-function: linear; }
  34.74% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.53%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-check .la-monitor-check__flick, .la-monitor-check .la-monitor-check__tick, .la-monitor-check .la-monitor-check__monitor { animation: none !important; } }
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
      <g className="la-monitor-check__monitor">
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
        <g className="la-monitor-check__tick">
          <path className="la-monitor-check__flick" pathLength={1} d="m9 10 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default MonitorCheckIcon
