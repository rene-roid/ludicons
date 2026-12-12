import type { SVGProps } from 'react'

export interface ChartNoAxesColumnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// live data: a new reading comes in and the bars jump to new values one after another, each with a little counter-move first; they hold a beat, then the next reading puts them back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-no-axes-column__fx-bar-1, .la-chart-no-axes-column__fx-bar-2, .la-chart-no-axes-column__fx-bar-3 { opacity: 0; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__real, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__real { animation: la-chart-no-axes-column-off 1s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-bar-1, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-bar-1 { animation: la-chart-no-axes-column-bar-1 1s both, la-chart-no-axes-column-on 1s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-bar-2, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-bar-2 { animation: la-chart-no-axes-column-bar-2 1s both, la-chart-no-axes-column-on 1s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-bar-3, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-bar-3 { animation: la-chart-no-axes-column-bar-3 1s both, la-chart-no-axes-column-on 1s both; }
@keyframes la-chart-no-axes-column-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-no-axes-column-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-no-axes-column-bar-1 {
  0% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; }
  0% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  9% { stroke-dasharray: 0.2737 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { stroke-dasharray: 0.7368 2; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 0.7368 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.3158 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-bar-2 {
  0% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; }
  6% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  15% { stroke-dasharray: 0.9895 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { stroke-dasharray: 0.3684 2; stroke-dashoffset: 0; }
  56% { stroke-dasharray: 0.3684 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.9474 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-bar-3 {
  0% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  12% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  21% { stroke-dasharray: 0.5895 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 0.8947 2; stroke-dashoffset: 0; }
  62% { stroke-dasharray: 0.8947 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.6316 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column .la-chart-no-axes-column__real, .la-chart-no-axes-column .la-chart-no-axes-column__fx-bar-1, .la-chart-no-axes-column .la-chart-no-axes-column__fx-bar-2, .la-chart-no-axes-column .la-chart-no-axes-column__fx-bar-3 { animation: none !important; } }
`

export function ChartNoAxesColumnIcon({ size = 24, animate, className, ...props }: ChartNoAxesColumnIconProps) {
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
      className={`la-chart-no-axes-column${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chart-no-axes-column__real" d="M5 21v-6" />
      <path className="la-chart-no-axes-column__real" d="M12 21V3" />
      <path className="la-chart-no-axes-column__real" d="M19 21V9" />
      <path className="la-chart-no-axes-column__fx-bar-1" pathLength={1} d="M5 21V2" />
      <path className="la-chart-no-axes-column__fx-bar-2" pathLength={1} d="M12 21V2" />
      <path className="la-chart-no-axes-column__fx-bar-3" pathLength={1} d="M19 21V2" />
    </svg>
  )
}

export default ChartNoAxesColumnIcon
