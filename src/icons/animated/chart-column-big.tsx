import { type SVGProps, useId } from 'react'

export interface ChartColumnBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New figures come in: both columns drop to the axis, loading up with ink on the way, and shoot up again solid,
// the short one first and the tall one past it; then the ink runs out of them through the top.
const css = `
.la-chart-column-big .la-chart-column-big__fx-bars, .la-chart-column-big .la-chart-column-big__fx-ink-a, .la-chart-column-big .la-chart-column-big__fx-ink-b { opacity: 0; }
.la-chart-column-big:hover .la-chart-column-big__real, .la-chart-column-big.la-on .la-chart-column-big__real { animation: la-chart-column-big-real 1s both; }
.la-chart-column-big:hover .la-chart-column-big__fx-bars, .la-chart-column-big.la-on .la-chart-column-big__fx-bars { animation: la-chart-column-big-bars 1s both; }
.la-chart-column-big:hover .la-chart-column-big__top-a, .la-chart-column-big.la-on .la-chart-column-big__top-a { animation: la-chart-column-big-top-a 1s both; }
.la-chart-column-big:hover .la-chart-column-big__fx-ink-a, .la-chart-column-big.la-on .la-chart-column-big__fx-ink-a { animation: la-chart-column-big-ink-a 1s both; }
.la-chart-column-big:hover .la-chart-column-big__top-b, .la-chart-column-big.la-on .la-chart-column-big__top-b { animation: la-chart-column-big-top-b 1s both; }
.la-chart-column-big:hover .la-chart-column-big__fx-ink-b, .la-chart-column-big.la-on .la-chart-column-big__fx-ink-b { animation: la-chart-column-big-ink-b 1s both; }
@keyframes la-chart-column-big-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.5% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-chart-column-big-bars {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-chart-column-big-top-a {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23%, 27% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { transform: none; }
}
@keyframes la-chart-column-big-ink-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84% { opacity: 1; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  84.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-chart-column-big-top-b {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23%, 39% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63%, 100% { transform: none; }
}
@keyframes la-chart-column-big-ink-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  93.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-big .la-chart-column-big__real, .la-chart-column-big .la-chart-column-big__fx-bars, .la-chart-column-big .la-chart-column-big__top-a, .la-chart-column-big .la-chart-column-big__fx-ink-a, .la-chart-column-big .la-chart-column-big__top-b, .la-chart-column-big .la-chart-column-big__fx-ink-b { animation: none !important; } }
`

export function ChartColumnBigIcon({ size = 24, animate, className, ...props }: ChartColumnBigIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const laneId = `la-chart-column-big-lane-${uid}`
  const wellId = `la-chart-column-big-well-${uid}`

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
      className={`la-chart-column-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={laneId}>
          <path d="M0 0h24v16H0z" />
        </clipPath>
        <clipPath id={wellId}>
          <path d="M7 8h4v32H7zM15 5h4v35h-4z" />
        </clipPath>
      </defs>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g className="la-chart-column-big__real">
        <rect x="15" y="5" width="4" height="12" rx="1" />
        <rect x="7" y="8" width="4" height="9" rx="1" />
      </g>
      <g className="la-chart-column-big__fx-bars">
        <path className="la-chart-column-big__fx-bars-in" d="M7 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <path className="la-chart-column-big__fx-bars-in" d="M15 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <g clipPath={`url(#${laneId})`}>
          <g className="la-chart-column-big__top-a">
            <path className="la-chart-column-big__fx-bars-in" d="M7 40V9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v40" />
            <g clipPath={`url(#${wellId})`}>
              <path className="la-chart-column-big__fx-ink-a" fill="currentColor" stroke="none" d="M7 8h4v9H7z" />
            </g>
          </g>
          <g className="la-chart-column-big__top-b">
            <path className="la-chart-column-big__fx-bars-in" d="M15 40V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v40" />
            <g clipPath={`url(#${wellId})`}>
              <path className="la-chart-column-big__fx-ink-b" fill="currentColor" stroke="none" d="M15 5h4v12h-4z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ChartColumnBigIcon
