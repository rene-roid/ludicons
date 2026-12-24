import { type SVGProps } from 'react'

export interface LogsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Following the log: the top line scrolls away, the others move up a place and a new entry is written at the bottom,
// and then the same once more.
const css = `
.la-logs .la-logs__fx-a, .la-logs .la-logs__fx-a-ticks, .la-logs .la-logs__fx-b, .la-logs .la-logs__fx-b-ticks { opacity: 0; }
.la-logs:hover .la-logs__scroll, .la-logs.la-on .la-logs__scroll { animation: la-logs-scroll 1.08s both; }
.la-logs:hover .la-logs__first, .la-logs.la-on .la-logs__first { animation: la-logs-first 1.08s both; }
.la-logs:hover .la-logs__second, .la-logs.la-on .la-logs__second { animation: la-logs-second 1.08s both; }
.la-logs:hover .la-logs__fx-a-ticks, .la-logs.la-on .la-logs__fx-a-ticks { animation: la-logs-a-ticks 1.08s both; }
.la-logs:hover .la-logs__fx-a, .la-logs.la-on .la-logs__fx-a { animation: la-logs-a 1.08s both; }
.la-logs:hover .la-logs__fx-b-ticks, .la-logs.la-on .la-logs__fx-b-ticks { animation: la-logs-b-ticks 1.08s both; }
.la-logs:hover .la-logs__fx-b, .la-logs.la-on .la-logs__fx-b { animation: la-logs-b 1.08s both; }
@keyframes la-logs-scroll {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.22%, 46.3% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.52% { transform: translateY(-14px); animation-timing-function: steps(1, end); }
  98.15%, 100% { transform: none; }
}
@keyframes la-logs-first {
  0%, 0% { opacity: 1; animation-timing-function: linear; }
  10.19% { opacity: 0; animation-timing-function: steps(1, end); }
  98.15%, 100% { opacity: 1; }
}
@keyframes la-logs-second {
  0%, 46.3% { opacity: 1; animation-timing-function: linear; }
  56.48% { opacity: 0; animation-timing-function: steps(1, end); }
  98.15%, 100% { opacity: 1; }
}
@keyframes la-logs-a-ticks {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.52% { opacity: 1; animation-timing-function: steps(1, end); }
  98.15%, 100% { opacity: 0; }
}
@keyframes la-logs-a {
  0% { opacity: 0; stroke-dasharray: .05 2.1; animation-timing-function: steps(1, end); }
  21.3% { opacity: 1; stroke-dasharray: .05 2.1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.74% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  98.15%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-logs-b-ticks {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  64.81% { opacity: 1; animation-timing-function: steps(1, end); }
  98.15%, 100% { opacity: 0; }
}
@keyframes la-logs-b {
  0% { opacity: 0; stroke-dasharray: .05 2.1; animation-timing-function: steps(1, end); }
  68.52% { opacity: 1; stroke-dasharray: .05 2.1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  87.96% { opacity: 1; stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  98.15%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-logs .la-logs__scroll, .la-logs .la-logs__first, .la-logs .la-logs__second, .la-logs .la-logs__fx-a-ticks, .la-logs .la-logs__fx-a, .la-logs .la-logs__fx-b-ticks, .la-logs .la-logs__fx-b { animation: none !important; } }
`

export function LogsIcon({ size = 24, animate, className, ...props }: LogsIconProps) {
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
      className={`la-logs${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-logs__scroll">
        <g className="la-logs__first">
          <path d="M3 5h1" />
          <path d="M8 5h1" />
          <path d="M13 5h8" />
        </g>
        <g className="la-logs__second">
          <path d="M3 12h1" />
          <path d="M8 12h1" />
          <path d="M13 12h8" />
        </g>
        <path d="M3 19h1" />
        <path d="M8 19h1" />
        <path d="M13 19h8" />
        <path className="la-logs__fx-a-ticks" d="M3 26h1M8 26h1" />
        <path className="la-logs__fx-a" pathLength={1} d="M13 26h8" />
        <path className="la-logs__fx-b-ticks" d="M3 33h1M8 33h1" />
        <path className="la-logs__fx-b" pathLength={1} d="M13 33h8" />
      </g>
    </svg>
  )
}

export default LogsIcon
