import type { SVGProps } from 'react'

export interface ChartBarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// live data: a new reading comes in and the bars jump to new values one after another, each with a little counter-move first; they hold a beat, then the next reading puts them back
// The bars are dashed stand-ins (dash length = value) swapped in for the Lucide bars while it plays, so the caps stay round at every length.
const css = `
.la-chart-bar__fx-bar-1, .la-chart-bar__fx-bar-2, .la-chart-bar__fx-bar-3 { opacity: 0; }
.la-chart-bar:hover .la-chart-bar__real, .la-chart-bar.la-on .la-chart-bar__real { animation: la-chart-bar-off 1s both; }
.la-chart-bar:hover .la-chart-bar__fx-bar-1, .la-chart-bar.la-on .la-chart-bar__fx-bar-1 { animation: la-chart-bar-bar-1 1s both, la-chart-bar-on 1s both; }
.la-chart-bar:hover .la-chart-bar__fx-bar-2, .la-chart-bar.la-on .la-chart-bar__fx-bar-2 { animation: la-chart-bar-bar-2 1s both, la-chart-bar-on 1s both; }
.la-chart-bar:hover .la-chart-bar__fx-bar-3, .la-chart-bar.la-on .la-chart-bar__fx-bar-3 { animation: la-chart-bar-bar-3 1s both, la-chart-bar-on 1s both; }
@keyframes la-chart-bar-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-chart-bar-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-chart-bar-bar-1 {
  0% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; }
  0% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  9% { stroke-dasharray: 0.1571 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { stroke-dasharray: 0.7857 2; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 0.7857 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.2143 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-bar-2 {
  0% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
  6% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  15% { stroke-dasharray: 0.9143 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { stroke-dasharray: 0.3571 2; stroke-dashoffset: 0; }
  56% { stroke-dasharray: 0.3571 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.8571 2; stroke-dashoffset: 0; }
}
@keyframes la-chart-bar-bar-3 {
  0% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  12% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  21% { stroke-dasharray: 0.5143 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { stroke-dasharray: 0.9286 2; stroke-dashoffset: 0; }
  62% { stroke-dasharray: 0.9286 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 0.5714 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar .la-chart-bar__real, .la-chart-bar .la-chart-bar__fx-bar-1, .la-chart-bar .la-chart-bar__fx-bar-2, .la-chart-bar .la-chart-bar__fx-bar-3 { animation: none !important; } }
`

export function ChartBarIcon({ size = 24, animate, className, ...props }: ChartBarIconProps) {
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
      className={`la-chart-bar${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-bar__real" d="M7 6h3" />
      <path className="la-chart-bar__real" d="M7 11h12" />
      <path className="la-chart-bar__real" d="M7 16h8" />
      <path className="la-chart-bar__fx-bar-1" pathLength={1} d="M7 6H21" />
      <path className="la-chart-bar__fx-bar-2" pathLength={1} d="M7 11H21" />
      <path className="la-chart-bar__fx-bar-3" pathLength={1} d="M7 16H21" />
    </svg>
  )
}

export default ChartBarIcon
