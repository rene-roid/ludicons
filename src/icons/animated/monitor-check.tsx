import type { SVGProps } from 'react'

export interface MonitorCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick is drawn back like a bowstring while the screen leans away on its stand, then it flicks out and swings the
// screen over with it; the screen eases upright.
const css = `
.la-monitor-check__screen { transform-box: view-box; transform-origin: 12px 17px; }
.la-monitor-check:hover .la-monitor-check__screen, .la-monitor-check.la-on .la-monitor-check__screen { animation: la-monitor-check-swing 0.95s both; }
.la-monitor-check:hover .la-monitor-check__tick, .la-monitor-check.la-on .la-monitor-check__tick { animation: la-monitor-check-flick 0.95s both; }
@keyframes la-monitor-check-swing {
  0%, 4% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 55% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-monitor-check-flick {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-check .la-monitor-check__screen, .la-monitor-check .la-monitor-check__tick { animation: none !important; } }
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
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path className="la-monitor-check__tick" pathLength={1} d="m9 10 2 2 4-4" />
      </g>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorCheckIcon
