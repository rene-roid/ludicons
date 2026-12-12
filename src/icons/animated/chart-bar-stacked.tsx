import type { SVGProps } from 'react'

export interface ChartBarStackedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// one series surges: in each bar the lower segment grows or shrinks and the upper segment rides up or down on top of it, keeping its own size, so the totals change with the split; they hold a beat, then the next reading puts them back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-bar-stacked__fx-bar-1, .la-chart-bar-stacked__fx-bar-2 { opacity: 0; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__real, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__real { animation: la-chart-bar-stacked-off 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__rider-1, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__rider-1 { animation: la-chart-bar-stacked-bar-1-cap 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-bar-1, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-bar-1 { animation: la-chart-bar-stacked-on 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-bar-1-cap, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-bar-1-cap { animation: la-chart-bar-stacked-bar-1-cap 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-bar-1-side, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-bar-1-side { animation: la-chart-bar-stacked-bar-1-side 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__rider-2, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__rider-2 { animation: la-chart-bar-stacked-bar-2-cap 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-bar-2, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-bar-2 { animation: la-chart-bar-stacked-on 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-bar-2-cap, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-bar-2-cap { animation: la-chart-bar-stacked-bar-2-cap 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__fx-bar-2-side, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__fx-bar-2-side { animation: la-chart-bar-stacked-bar-2-side 1s both; }
@keyframes la-chart-bar-stacked-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-bar-stacked-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-bar-stacked-bar-1-cap {
  0% { transform: none; }
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translateX(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translateX(-4px); }
  50% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-bar-stacked-bar-1-side {
  0% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
  0% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  9% { stroke-dasharray: 0.72 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { stroke-dasharray: 0.4 2; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 0.4 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-stacked-bar-2-cap {
  0% { transform: none; }
  6% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateX(3px); }
  56% { transform: translateX(3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-bar-stacked-bar-2-side {
  0% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; }
  6% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  15% { stroke-dasharray: 0.4133 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; }
  56% { stroke-dasharray: 0.6667 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.4667 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar-stacked .la-chart-bar-stacked__real, .la-chart-bar-stacked .la-chart-bar-stacked__rider-1, .la-chart-bar-stacked .la-chart-bar-stacked__fx-bar-1, .la-chart-bar-stacked .la-chart-bar-stacked__fx-bar-1-cap, .la-chart-bar-stacked .la-chart-bar-stacked__fx-bar-1-side, .la-chart-bar-stacked .la-chart-bar-stacked__rider-2, .la-chart-bar-stacked .la-chart-bar-stacked__fx-bar-2, .la-chart-bar-stacked .la-chart-bar-stacked__fx-bar-2-cap, .la-chart-bar-stacked .la-chart-bar-stacked__fx-bar-2-side { animation: none !important; } }
`

export function ChartBarStackedIcon({ size = 24, animate, className, ...props }: ChartBarStackedIconProps) {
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
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <rect className="la-chart-bar-stacked__real" x="7" y="5" width="12" height="4" rx="1" />
      <rect className="la-chart-bar-stacked__real" x="7" y="13" width="9" height="4" rx="1" />
      <g className="la-chart-bar-stacked__fx-bar-1">
        <path className="la-chart-bar-stacked__fx-bar-1-base" d="M8 9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1" />
        <path className="la-chart-bar-stacked__fx-bar-1-cap" d="M18 5a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1" />
        <path className="la-chart-bar-stacked__fx-bar-1-side" pathLength={1} d="M8 5H23" />
        <path className="la-chart-bar-stacked__fx-bar-1-side" pathLength={1} d="M8 9H23" />
      </g>
      <path className="la-chart-bar-stacked__rider-1" d="M15 5v4" />
      <g className="la-chart-bar-stacked__fx-bar-2">
        <path className="la-chart-bar-stacked__fx-bar-2-base" d="M8 17a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1" />
        <path className="la-chart-bar-stacked__fx-bar-2-cap" d="M15 13a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1" />
        <path className="la-chart-bar-stacked__fx-bar-2-side" pathLength={1} d="M8 13H23" />
        <path className="la-chart-bar-stacked__fx-bar-2-side" pathLength={1} d="M8 17H23" />
      </g>
      <path className="la-chart-bar-stacked__rider-2" d="M11 13v4" />
    </svg>
  )
}

export default ChartBarStackedIcon
