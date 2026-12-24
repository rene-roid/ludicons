import { type SVGProps, useId } from 'react'

export interface ChartColumnStackedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding up: both stacks drop to the axis, then are built again part by part: the lower parts shoot up solid
// with ink, the upper parts are pushed out on top of them, and the total is there; then the ink runs out.
const css = `
.la-chart-column-stacked .la-chart-column-stacked__fx-bars, .la-chart-column-stacked .la-chart-column-stacked__fx-ink-a, .la-chart-column-stacked .la-chart-column-stacked__fx-ink-b { opacity: 0; }
.la-chart-column-stacked:hover .la-chart-column-stacked__real, .la-chart-column-stacked.la-on .la-chart-column-stacked__real { animation: la-chart-column-stacked-real 1.05s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-bars, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-bars { animation: la-chart-column-stacked-bars 1.05s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__top-a, .la-chart-column-stacked.la-on .la-chart-column-stacked__top-a { animation: la-chart-column-stacked-top-a 1.05s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__mid-a, .la-chart-column-stacked.la-on .la-chart-column-stacked__mid-a { animation: la-chart-column-stacked-mid-a 1.05s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-ink-a, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-ink-a { animation: la-chart-column-stacked-ink-a 1.05s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__top-b, .la-chart-column-stacked.la-on .la-chart-column-stacked__top-b { animation: la-chart-column-stacked-top-b 1.05s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__mid-b, .la-chart-column-stacked.la-on .la-chart-column-stacked__mid-b { animation: la-chart-column-stacked-mid-b 1.05s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-ink-b, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-ink-b { animation: la-chart-column-stacked-ink-b 1.05s both; }
@keyframes la-chart-column-stacked-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.38% { opacity: 0; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 1; }
}
@keyframes la-chart-column-stacked-bars {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.38% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-chart-column-stacked-top-a {
  0%, 2.86% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.9%, 24.76% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.14%, 42.86% { transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.14%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-mid-a {
  0%, 2.86% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.9%, 24.76% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.14%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-ink-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.86%, 72.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; transform: translateY(-4px); animation-timing-function: steps(1, end); }
  86.19%, 100% { opacity: 0; transform: none; }
}
@keyframes la-chart-column-stacked-top-b {
  0%, 2.86% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.9%, 30.48% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.62%, 51.43% { transform: translateY(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.71%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-mid-b {
  0%, 2.86% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.9%, 30.48% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.62%, 100% { transform: none; }
}
@keyframes la-chart-column-stacked-ink-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.86%, 76.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; transform: translateY(-8px); animation-timing-function: steps(1, end); }
  93.81%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-stacked .la-chart-column-stacked__real, .la-chart-column-stacked .la-chart-column-stacked__fx-bars, .la-chart-column-stacked .la-chart-column-stacked__top-a, .la-chart-column-stacked .la-chart-column-stacked__mid-a, .la-chart-column-stacked .la-chart-column-stacked__fx-ink-a, .la-chart-column-stacked .la-chart-column-stacked__top-b, .la-chart-column-stacked .la-chart-column-stacked__mid-b, .la-chart-column-stacked .la-chart-column-stacked__fx-ink-b { animation: none !important; } }
`

export function ChartColumnStackedIcon({ size = 24, animate, className, ...props }: ChartColumnStackedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const laneId = `la-chart-column-stacked-lane-${uid}`
  const wellId = `la-chart-column-stacked-well-${uid}`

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
      className={`la-chart-column-stacked${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={laneId}>
          <path d="M0 0h24v16H0z" />
        </clipPath>
        <clipPath id={wellId}>
          <path d="M7 13h4v27H7zM15 9h4v31h-4z" />
        </clipPath>
      </defs>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g className="la-chart-column-stacked__real">
        <path d="M11 13H7" />
        <path d="M19 9h-4" />
        <rect x="15" y="5" width="4" height="12" rx="1" />
        <rect x="7" y="8" width="4" height="9" rx="1" />
      </g>
      <g className="la-chart-column-stacked__fx-bars">
        <path className="la-chart-column-stacked__fx-bars-in" d="M7 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <path className="la-chart-column-stacked__fx-bars-in" d="M15 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <g clipPath={`url(#${laneId})`}>
          <g className="la-chart-column-stacked__top-a"><path className="la-chart-column-stacked__fx-bars-in" d="M7 40V9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v40" /></g>
          <g className="la-chart-column-stacked__mid-a">
            <path className="la-chart-column-stacked__fx-bars-in" d="M11 13H7" />
            <g clipPath={`url(#${wellId})`}>
              <path className="la-chart-column-stacked__fx-ink-a" fill="currentColor" stroke="none" d="M7 13h4v4H7z" />
            </g>
          </g>
          <g className="la-chart-column-stacked__top-b"><path className="la-chart-column-stacked__fx-bars-in" d="M15 40V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v40" /></g>
          <g className="la-chart-column-stacked__mid-b">
            <path className="la-chart-column-stacked__fx-bars-in" d="M19 9h-4" />
            <g clipPath={`url(#${wellId})`}>
              <path className="la-chart-column-stacked__fx-ink-b" fill="currentColor" stroke="none" d="M15 9h4v8h-4z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ChartColumnStackedIcon
