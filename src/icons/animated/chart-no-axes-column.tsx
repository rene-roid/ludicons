import type { SVGProps } from 'react'

export interface ChartNoAxesColumnIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live figures, like chart-column: the columns glide to a new set of values, then to another, one just after the
// other, and settle on their own again.
const css = `
.la-chart-no-axes-column .la-chart-no-axes-column__fx-a { opacity: 0; }
.la-chart-no-axes-column .la-chart-no-axes-column__fx-b { opacity: 0; }
.la-chart-no-axes-column .la-chart-no-axes-column__fx-c { opacity: 0; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__column, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__column { animation: la-chart-no-axes-column-column 0.9s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-a, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-a { animation: la-chart-no-axes-column-fx-a 0.9s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-b, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-b { animation: la-chart-no-axes-column-fx-b 0.9s both; }
.la-chart-no-axes-column:hover .la-chart-no-axes-column__fx-c, .la-chart-no-axes-column.la-on .la-chart-no-axes-column__fx-c { animation: la-chart-no-axes-column-fx-c 0.9s both; }
@keyframes la-chart-no-axes-column-column {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-chart-no-axes-column-fx-a {
  0%, 4.44% { opacity: 1; stroke-dasharray: 6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67%, 33.33% { opacity: 1; stroke-dasharray: 17 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.56%, 62.22% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89% { opacity: 1; stroke-dasharray: 6 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 6 99; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-fx-b {
  0%, 8.89% { opacity: 1; stroke-dasharray: 18 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.11%, 37.78% { opacity: 1; stroke-dasharray: 6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 66.67% { opacity: 1; stroke-dasharray: 16 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; stroke-dasharray: 18 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 18 99; stroke-dashoffset: 0; }
}
@keyframes la-chart-no-axes-column-fx-c {
  0%, 13.33% { opacity: 1; stroke-dasharray: 12 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.56%, 42.22% { opacity: 1; stroke-dasharray: 18 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.44%, 71.11% { opacity: 1; stroke-dasharray: 4.5 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-dasharray: 12 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 12 99; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-no-axes-column .la-chart-no-axes-column__column, .la-chart-no-axes-column .la-chart-no-axes-column__fx-a, .la-chart-no-axes-column .la-chart-no-axes-column__fx-b, .la-chart-no-axes-column .la-chart-no-axes-column__fx-c { animation: none !important; } }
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
      <path className="la-chart-no-axes-column__column" d="M5 21v-6" />
      <path className="la-chart-no-axes-column__column" d="M12 21V3" />
      <path className="la-chart-no-axes-column__column" d="M19 21V9" />
      <path className="la-chart-no-axes-column__fx-a" pathLength={18} d="M5 21v-18" />
      <path className="la-chart-no-axes-column__fx-b" pathLength={18} d="M12 21v-18" />
      <path className="la-chart-no-axes-column__fx-c" pathLength={18} d="M19 21v-18" />
    </svg>
  )
}

export default ChartNoAxesColumnIcon
