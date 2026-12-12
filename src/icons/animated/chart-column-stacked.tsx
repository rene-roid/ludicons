import type { SVGProps } from 'react'

export interface ChartColumnStackedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// one series surges: in each bar the lower segment grows or shrinks and the upper segment rides up or down on top of it, keeping its own size, so the totals change with the split; they hold a beat, then the next reading puts them back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-column-stacked__fx-bar-1, .la-chart-column-stacked__fx-bar-2 { opacity: 0; }
.la-chart-column-stacked:hover .la-chart-column-stacked__real, .la-chart-column-stacked.la-on .la-chart-column-stacked__real { animation: la-chart-column-stacked-off 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__rider-1, .la-chart-column-stacked.la-on .la-chart-column-stacked__rider-1 { animation: la-chart-column-stacked-bar-1-cap 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-bar-1, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-bar-1 { animation: la-chart-column-stacked-on 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-bar-1-cap, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-bar-1-cap { animation: la-chart-column-stacked-bar-1-cap 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-bar-1-side, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-bar-1-side { animation: la-chart-column-stacked-bar-1-side 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__rider-2, .la-chart-column-stacked.la-on .la-chart-column-stacked__rider-2 { animation: la-chart-column-stacked-bar-2-cap 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-bar-2, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-bar-2 { animation: la-chart-column-stacked-on 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-bar-2-cap, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-bar-2-cap { animation: la-chart-column-stacked-bar-2-cap 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__fx-bar-2-side, .la-chart-column-stacked.la-on .la-chart-column-stacked__fx-bar-2-side { animation: la-chart-column-stacked-bar-2-side 1s both; }
@keyframes la-chart-column-stacked-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-column-stacked-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-column-stacked-bar-1-cap {
  0% { transform: none; }
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translateY(-3px); }
  50% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-column-stacked-bar-1-side {
  0% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; }
  0% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  9% { stroke-dasharray: 0.4133 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-column-stacked-bar-2-cap {
  0% { transform: none; }
  6% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateY(4px); }
  56% { transform: translateY(4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-column-stacked-bar-2-side {
  0% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
  6% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  15% { stroke-dasharray: 0.72 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { stroke-dasharray: 0.4 2; stroke-dashoffset: 0; }
  56% { stroke-dasharray: 0.4 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-stacked .la-chart-column-stacked__real, .la-chart-column-stacked .la-chart-column-stacked__rider-1, .la-chart-column-stacked .la-chart-column-stacked__fx-bar-1, .la-chart-column-stacked .la-chart-column-stacked__fx-bar-1-cap, .la-chart-column-stacked .la-chart-column-stacked__fx-bar-1-side, .la-chart-column-stacked .la-chart-column-stacked__rider-2, .la-chart-column-stacked .la-chart-column-stacked__fx-bar-2, .la-chart-column-stacked .la-chart-column-stacked__fx-bar-2-cap, .la-chart-column-stacked .la-chart-column-stacked__fx-bar-2-side { animation: none !important; } }
`

export function ChartColumnStackedIcon({ size = 24, animate, className, ...props }: ChartColumnStackedIconProps) {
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
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <rect className="la-chart-column-stacked__real" x="7" y="8" width="4" height="9" rx="1" />
      <rect className="la-chart-column-stacked__real" x="15" y="5" width="4" height="12" rx="1" />
      <g className="la-chart-column-stacked__fx-bar-1">
        <path className="la-chart-column-stacked__fx-bar-1-base" d="M7 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <path className="la-chart-column-stacked__fx-bar-1-cap" d="M7 9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1" />
        <path className="la-chart-column-stacked__fx-bar-1-side" pathLength={1} d="M7 16V1" />
        <path className="la-chart-column-stacked__fx-bar-1-side" pathLength={1} d="M11 16V1" />
      </g>
      <path className="la-chart-column-stacked__rider-1" d="M11 13H7" />
      <g className="la-chart-column-stacked__fx-bar-2">
        <path className="la-chart-column-stacked__fx-bar-2-base" d="M15 16a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1" />
        <path className="la-chart-column-stacked__fx-bar-2-cap" d="M15 6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1" />
        <path className="la-chart-column-stacked__fx-bar-2-side" pathLength={1} d="M15 16V1" />
        <path className="la-chart-column-stacked__fx-bar-2-side" pathLength={1} d="M19 16V1" />
      </g>
      <path className="la-chart-column-stacked__rider-2" d="M19 9h-4" />
    </svg>
  )
}

export default ChartColumnStackedIcon
