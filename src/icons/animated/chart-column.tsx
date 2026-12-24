import type { SVGProps } from 'react'

export interface ChartColumnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live figures: the columns glide to a new set of values, then to another, one just after the other, and settle on
// their own again.
const css = `
.la-chart-column .la-chart-column__fx-a { opacity: 0; }
.la-chart-column .la-chart-column__fx-b { opacity: 0; }
.la-chart-column .la-chart-column__fx-c { opacity: 0; }
.la-chart-column:hover .la-chart-column__column, .la-chart-column.la-on .la-chart-column__column { animation: la-chart-column-column 0.9s both; }
.la-chart-column:hover .la-chart-column__fx-a, .la-chart-column.la-on .la-chart-column__fx-a { animation: la-chart-column-fx-a 0.9s both; }
.la-chart-column:hover .la-chart-column__fx-b, .la-chart-column.la-on .la-chart-column__fx-b { animation: la-chart-column-fx-b 0.9s both; }
.la-chart-column:hover .la-chart-column__fx-c, .la-chart-column.la-on .la-chart-column__fx-c { animation: la-chart-column-fx-c 0.9s both; }
@keyframes la-chart-column-column {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-chart-column-fx-a {
  0%, 4.44% { opacity: 1; stroke-dasharray: 3 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67%, 33.33% { opacity: 1; stroke-dasharray: 11.5 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.56%, 62.22% { opacity: 1; stroke-dasharray: 5 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89% { opacity: 1; stroke-dasharray: 3 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 3 99; stroke-dashoffset: 0; }
}
@keyframes la-chart-column-fx-b {
  0%, 8.89% { opacity: 1; stroke-dasharray: 12 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.11%, 37.78% { opacity: 1; stroke-dasharray: 3.5 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 66.67% { opacity: 1; stroke-dasharray: 11 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; stroke-dasharray: 12 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 12 99; stroke-dashoffset: 0; }
}
@keyframes la-chart-column-fx-c {
  0%, 13.33% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.56%, 42.22% { opacity: 1; stroke-dasharray: 12 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.44%, 71.11% { opacity: 1; stroke-dasharray: 2.5 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 8 99; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column .la-chart-column__column, .la-chart-column .la-chart-column__fx-a, .la-chart-column .la-chart-column__fx-b, .la-chart-column .la-chart-column__fx-c { animation: none !important; } }
`

export function ChartColumnIcon({ size = 24, animate, className, ...props }: ChartColumnIconProps) {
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
      className={`la-chart-column${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-chart-column__column" d="M18 17V9" />
      <path className="la-chart-column__column" d="M13 17V5" />
      <path className="la-chart-column__column" d="M8 17v-3" />
      <path className="la-chart-column__fx-a" pathLength={12} d="M8 17v-12" />
      <path className="la-chart-column__fx-b" pathLength={12} d="M13 17v-12" />
      <path className="la-chart-column__fx-c" pathLength={12} d="M18 17v-12" />
    </svg>
  )
}

export default ChartColumnIcon
