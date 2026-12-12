import type { SVGProps } from 'react'

export interface ChartColumnStackedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// the mix shifts: the totals stay put while the divider in each bar slides, share moving from one stacked series to the other, each with a little counter-move first; they hold a beat, then slide back
const css = `
.la-chart-column-stacked:hover .la-chart-column-stacked__div-1, .la-chart-column-stacked.la-on .la-chart-column-stacked__div-1 { animation: la-chart-column-stacked-div-1 1s both; }
.la-chart-column-stacked:hover .la-chart-column-stacked__div-2, .la-chart-column-stacked.la-on .la-chart-column-stacked__div-2 { animation: la-chart-column-stacked-div-2 1s both; }
@keyframes la-chart-column-stacked-div-1 {
  0% { transform: none; }
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translateY(-2.5px); }
  50% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-column-stacked-div-2 {
  0% { transform: none; }
  6% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateY(3px); }
  56% { transform: translateY(3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-column-stacked .la-chart-column-stacked__div-1, .la-chart-column-stacked .la-chart-column-stacked__div-2 { animation: none !important; } }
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
      <rect x="7" y="8" width="4" height="9" rx="1" />
      <rect x="15" y="5" width="4" height="12" rx="1" />
      <path className="la-chart-column-stacked__div-1" d="M11 13H7" />
      <path className="la-chart-column-stacked__div-2" d="M19 9h-4" />
    </svg>
  )
}

export default ChartColumnStackedIcon
