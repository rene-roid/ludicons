import type { SVGProps } from 'react'

export interface ChartBarStackedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// the mix shifts: the totals stay put while the divider in each bar slides, share moving from one stacked series to the other, each with a little counter-move first; they hold a beat, then slide back
const css = `
.la-chart-bar-stacked:hover .la-chart-bar-stacked__div-1, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__div-1 { animation: la-chart-bar-stacked-div-1 1s both; }
.la-chart-bar-stacked:hover .la-chart-bar-stacked__div-2, .la-chart-bar-stacked.la-on .la-chart-bar-stacked__div-2 { animation: la-chart-bar-stacked-div-2 1s both; }
@keyframes la-chart-bar-stacked-div-1 {
  0% { transform: none; }
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translateX(0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translateX(-3.5px); }
  50% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chart-bar-stacked-div-2 {
  0% { transform: none; }
  6% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateX(2.5px); }
  56% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chart-bar-stacked .la-chart-bar-stacked__div-1, .la-chart-bar-stacked .la-chart-bar-stacked__div-2 { animation: none !important; } }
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
      <rect x="7" y="5" width="12" height="4" rx="1" />
      <rect x="7" y="13" width="9" height="4" rx="1" />
      <path className="la-chart-bar-stacked__div-1" d="M15 5v4" />
      <path className="la-chart-bar-stacked__div-2" d="M11 13v4" />
    </svg>
  )
}

export default ChartBarStackedIcon
