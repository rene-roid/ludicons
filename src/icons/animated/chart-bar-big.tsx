import { type SVGProps, useId } from 'react'

export interface ChartBarBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bar chart race: both bars are pulled in to the start line, loading up with ink on the way, and shoot out again,
// solid black: the bottom one is off first, the top one comes from behind, overtakes and wins; at the finish the
// ink runs out of them.
const css = `
.la-chart-bar-big .la-chart-bar-big__fx-bars, .la-chart-bar-big .la-chart-bar-big__fx-ink-a, .la-chart-bar-big .la-chart-bar-big__fx-ink-b { opacity: 0; }
.la-chart-bar-big:hover .la-chart-bar-big__real, .la-chart-bar-big.la-on .la-chart-bar-big__real { animation: la-chart-bar-big-real 1.2s both; }
.la-chart-bar-big:hover .la-chart-bar-big__fx-bars, .la-chart-bar-big.la-on .la-chart-bar-big__fx-bars { animation: la-chart-bar-big-bars 1.2s both; }
.la-chart-bar-big:hover .la-chart-bar-big__end-a, .la-chart-bar-big.la-on .la-chart-bar-big__end-a { animation: la-chart-bar-big-end-a 1.2s both; }
.la-chart-bar-big:hover .la-chart-bar-big__fx-ink-a, .la-chart-bar-big.la-on .la-chart-bar-big__fx-ink-a { animation: la-chart-bar-big-ink-a 1.2s both; }
.la-chart-bar-big:hover .la-chart-bar-big__end-b, .la-chart-bar-big.la-on .la-chart-bar-big__end-b { animation: la-chart-bar-big-end-b 1.2s both; }
.la-chart-bar-big:hover .la-chart-bar-big__fx-ink-b, .la-chart-bar-big.la-on .la-chart-bar-big__fx-ink-b { animation: la-chart-bar-big-ink-b 1.2s both; }
@keyframes la-chart-bar-big-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 1; }
}
@keyframes la-chart-bar-big-bars {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; }
}
@keyframes la-chart-bar-big-end-a {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.5%, 39.17% { transform: translateX(-9px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-chart-bar-big-ink-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateX(-12px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  26.67%, 72.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  89.17% { opacity: 1; transform: translateX(12px); animation-timing-function: steps(1, end); }
  89.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-big-end-b {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.5%, 32.5% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  53.33%, 100% { transform: none; }
}
@keyframes la-chart-bar-big-ink-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  26.67%, 60.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  77.5% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  77.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar-big .la-chart-bar-big__real, .la-chart-bar-big .la-chart-bar-big__fx-bars, .la-chart-bar-big .la-chart-bar-big__end-a, .la-chart-bar-big .la-chart-bar-big__fx-ink-a, .la-chart-bar-big .la-chart-bar-big__end-b, .la-chart-bar-big .la-chart-bar-big__fx-ink-b { animation: none !important; } }
`

export function ChartBarBigIcon({ size = 24, animate, className, ...props }: ChartBarBigIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const laneAId = `la-chart-bar-big-lane-a-${uid}`
  const wellAId = `la-chart-bar-big-well-a-${uid}`
  const laneBId = `la-chart-bar-big-lane-b-${uid}`
  const wellBId = `la-chart-bar-big-well-b-${uid}`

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
      className={`la-chart-bar-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={laneAId}>
          <path d="M8 3h16v8H8z" />
        </clipPath>
        <clipPath id={wellAId}>
          <path d="M-20 5H19v4H-20z" />
        </clipPath>
        <clipPath id={laneBId}>
          <path d="M8 11h16v8H8z" />
        </clipPath>
        <clipPath id={wellBId}>
          <path d="M-20 13H16v4H-20z" />
        </clipPath>
      </defs>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g className="la-chart-bar-big__real">
        <rect x="7" y="13" width="9" height="4" rx="1" />
        <rect x="7" y="5" width="12" height="4" rx="1" />
      </g>
      <g className="la-chart-bar-big__fx-bars">
        <path className="la-chart-bar-big__fx-bars-in" d="M8 5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1" />
        <g clipPath={`url(#${laneAId})`}>
          <g className="la-chart-bar-big__end-a">
            <path className="la-chart-bar-big__fx-bars-in" d="M-10 5H18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H-10" />
            <g clipPath={`url(#${wellAId})`}>
              <path className="la-chart-bar-big__fx-ink-a" fill="currentColor" stroke="none" d="M7 5H19v4H7z" />
            </g>
          </g>
        </g>
        <path className="la-chart-bar-big__fx-bars-in" d="M8 13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1" />
        <g clipPath={`url(#${laneBId})`}>
          <g className="la-chart-bar-big__end-b">
            <path className="la-chart-bar-big__fx-bars-in" d="M-10 13H15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H-10" />
            <g clipPath={`url(#${wellBId})`}>
              <path className="la-chart-bar-big__fx-ink-b" fill="currentColor" stroke="none" d="M7 13H16v4H7z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ChartBarBigIcon
