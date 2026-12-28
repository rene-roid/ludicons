import { type SVGProps } from 'react'

export interface TrendingDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The trend is plotted: the arrowhead folds in and the line runs back to its last peak, and from there it falls
// again to a new low, where the arrowhead opens.
const css = `
.la-trending-down:hover .la-trending-down__line, .la-trending-down.la-on .la-trending-down__line { animation: la-trending-down-line 0.95s both; }
.la-trending-down:hover .la-trending-down__head, .la-trending-down.la-on .la-trending-down__head { animation: la-trending-down-head 0.95s both; }
@keyframes la-trending-down-line {
  0%, 8% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 38% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.425; animation-timing-function: cubic-bezier(.45, 0, .5, .9); }
  76%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-down-head {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  13% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  74% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  97%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-trending-down .la-trending-down__line, .la-trending-down .la-trending-down__head { animation: none !important; } }
`

export function TrendingDownIcon({ size = 24, animate, className, ...props }: TrendingDownIconProps) {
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
      className={`la-trending-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-trending-down__head" pathLength={1} d="M16 17h6v-6" />
      <path className="la-trending-down__line" pathLength={1} d="m22 17-8.5-8.5-5 5L2 7" />
    </svg>
  )
}

export default TrendingDownIcon
