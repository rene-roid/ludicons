import { type SVGProps, useId } from 'react'

export interface ChartBarStackedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding up: both bars are pulled in to the start line, then built up again part by part: first the first part
// shoots out, filled with ink, then the second part is pushed out from behind it, and the total is there; then the
// ink runs out.
const css = `
.la-chart-bar-stacked .la-chart-bar-stacked__fx-bars, .la-chart-bar-stacked .la-chart-bar-stacked__fx-ink-a, .la-chart-bar-stacked .la-chart-bar-stacked__fx-ink-b { opacity: 0; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__real, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__real { animation: la-chart-bar-stacked-real 1.2s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-bars, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-bars { animation: la-chart-bar-stacked-bars 1.2s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__end-a, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__end-a { animation: la-chart-bar-stacked-end-a 1.2s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__div-a, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__div-a { animation: la-chart-bar-stacked-div-a 1.2s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-ink-a, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-ink-a { animation: la-chart-bar-stacked-ink-a 1.2s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__end-b, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__end-b { animation: la-chart-bar-stacked-end-b 1.2s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__div-b, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__div-b { animation: la-chart-bar-stacked-div-b 1.2s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-ink-b, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-ink-b { animation: la-chart-bar-stacked-ink-b 1.2s both; }
@keyframes la-chart-bar-stacked-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 1; }
}
@keyframes la-chart-bar-stacked-bars {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; }
}
@keyframes la-chart-bar-stacked-end-a {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.5%, 31.67% { transform: translateX(-9px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  45%, 48.33% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  61.67%, 100% { transform: none; }
}
@keyframes la-chart-bar-stacked-div-a {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.5%, 31.67% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  45%, 100% { transform: none; }
}
@keyframes la-chart-bar-stacked-ink-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateX(-8px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  26.67%, 69.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  85.83% { opacity: 1; transform: translateX(8px); animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; transform: none; }
}
@keyframes la-chart-bar-stacked-end-b {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.5%, 39.17% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  48.33%, 51.67% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-chart-bar-stacked-div-b {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  27.5%, 39.17% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.25, .6, .35, 1); }
  48.33%, 100% { transform: none; }
}
@keyframes la-chart-bar-stacked-ink-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  26.67%, 72.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  89.17% { opacity: 1; transform: translateX(4px); animation-timing-function: steps(1, end); }
  89.33%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar-stacked .la-chart-bar-stacked__real, .la-chart-bar-stacked .la-chart-bar-stacked__fx-bars, .la-chart-bar-stacked .la-chart-bar-stacked__end-a, .la-chart-bar-stacked .la-chart-bar-stacked__div-a, .la-chart-bar-stacked .la-chart-bar-stacked__fx-ink-a, .la-chart-bar-stacked .la-chart-bar-stacked__end-b, .la-chart-bar-stacked .la-chart-bar-stacked__div-b, .la-chart-bar-stacked .la-chart-bar-stacked__fx-ink-b { animation: none !important; } }
`

export function ChartBarStackedIcon({ size = 24, animate, className, ...props }: ChartBarStackedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const laneAId = `la-chart-bar-stacked-lane-a-${uid}`
  const wellAId = `la-chart-bar-stacked-well-a-${uid}`
  const laneBId = `la-chart-bar-stacked-lane-b-${uid}`
  const wellBId = `la-chart-bar-stacked-well-b-${uid}`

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
      className={`la-chart-bar-stacked${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={laneAId}>
          <path d="M8 3h16v8H8z" />
        </clipPath>
        <clipPath id={wellAId}>
          <path d="M-20 5H15v4H-20z" />
        </clipPath>
        <clipPath id={laneBId}>
          <path d="M8 11h16v8H8z" />
        </clipPath>
        <clipPath id={wellBId}>
          <path d="M-20 13H11v4H-20z" />
        </clipPath>
      </defs>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g className="la-chart-bar-stacked__real">
        <path d="M11 13v4" />
        <path d="M15 5v4" />
        <rect x="7" y="13" width="9" height="4" rx="1" />
        <rect x="7" y="5" width="12" height="4" rx="1" />
      </g>
      <g className="la-chart-bar-stacked__fx-bars">
        <path className="la-chart-bar-stacked__fx-bars-in" d="M8 5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1" />
        <g clipPath={`url(#${laneAId})`}>
          <g className="la-chart-bar-stacked__end-a">
            <path className="la-chart-bar-stacked__fx-bars-in" d="M-10 5H18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H-10" />
          </g>
          <g className="la-chart-bar-stacked__div-a">
            <path className="la-chart-bar-stacked__fx-bars-in" d="M15 5v4" />
            <g clipPath={`url(#${wellAId})`}>
              <path className="la-chart-bar-stacked__fx-ink-a" fill="currentColor" stroke="none" d="M7 5H15v4H7z" />
            </g>
          </g>
        </g>
        <path className="la-chart-bar-stacked__fx-bars-in" d="M8 13a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1" />
        <g clipPath={`url(#${laneBId})`}>
          <g className="la-chart-bar-stacked__end-b">
            <path className="la-chart-bar-stacked__fx-bars-in" d="M-10 13H15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H-10" />
          </g>
          <g className="la-chart-bar-stacked__div-b">
            <path className="la-chart-bar-stacked__fx-bars-in" d="M11 13v4" />
            <g clipPath={`url(#${wellBId})`}>
              <path className="la-chart-bar-stacked__fx-ink-b" fill="currentColor" stroke="none" d="M7 13H11v4H7z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ChartBarStackedIcon
