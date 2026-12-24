import type { SVGProps } from 'react'

export interface MonitorXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Disconnected: the X is drawn back and struck across the screen in two big strokes, each one knocking the
// monitor down a little; it holds large and bold, then eases back to its size.
const css = `
.la-monitor-x .la-monitor-x__x { transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-x:hover .la-monitor-x__one, .la-monitor-x.la-on .la-monitor-x__one { animation: la-monitor-x-first .95s both; }
.la-monitor-x:hover .la-monitor-x__two, .la-monitor-x.la-on .la-monitor-x__two { animation: la-monitor-x-second .95s both; }
.la-monitor-x:hover .la-monitor-x__x, .la-monitor-x.la-on .la-monitor-x__x { animation: la-monitor-x-size .95s both; }
.la-monitor-x:hover .la-monitor-x__monitor, .la-monitor-x.la-on .la-monitor-x__monitor { animation: la-monitor-x-knock .95s both; }
@keyframes la-monitor-x-first {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  11.68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  24.21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  34.74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-x-second {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  11.68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  42.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  52.63%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-x-size {
  0% { transform: none; animation-timing-function: steps(1, end); }
  11.79% { transform: scale(1.55); animation-timing-function: linear; }
  68.42% { transform: scale(1.55); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-monitor-x-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  33.68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.58% { transform: none; animation-timing-function: steps(1, end); }
  51.58% { transform: translateY(1px); animation-timing-function: linear; }
  58.95% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-x .la-monitor-x__one, .la-monitor-x .la-monitor-x__two, .la-monitor-x .la-monitor-x__x, .la-monitor-x .la-monitor-x__monitor { animation: none !important; } }
`

export function MonitorXIcon({ size = 24, animate, className, ...props }: MonitorXIconProps) {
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
      className={`la-monitor-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-monitor-x__monitor">
        <g className="la-monitor-x__x">
          <path className="la-monitor-x__one" pathLength={1} d="m9.5 12.5 5-5" />
          <path className="la-monitor-x__two" pathLength={1} d="m14.5 12.5-5-5" />
        </g>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorXIcon
