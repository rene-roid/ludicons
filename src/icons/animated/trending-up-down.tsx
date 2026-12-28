import { type SVGProps } from 'react'

export interface TrendingUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The trend is plotted, as in trending-up: both arrowheads fold in and the lines run back, and then one climbs
// again to its new high and the other falls, and both arrowheads open.
const css = `
.la-trending-up-down:hover .la-trending-up-down__line, .la-trending-up-down.la-on .la-trending-up-down__line { animation: la-trending-up-down-line 0.95s both; }
.la-trending-up-down:hover .la-trending-up-down__head, .la-trending-up-down.la-on .la-trending-up-down__head { animation: la-trending-up-down-head 0.95s both; }
.la-trending-up-down:hover .la-trending-up-down__fork, .la-trending-up-down.la-on .la-trending-up-down__fork { animation: la-trending-up-down-fork 0.95s both; }
@keyframes la-trending-up-down-line {
  0%, 8% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 38% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.474; animation-timing-function: cubic-bezier(.45, 0, .5, .9); }
  76%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-down-head {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  13% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  74% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  97%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-down-fork {
  0%, 8% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 46% { stroke-dasharray: .3 3; animation-timing-function: cubic-bezier(.45, 0, .5, .9); }
  76%, 100% { stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-trending-up-down .la-trending-up-down__line, .la-trending-up-down .la-trending-up-down__head, .la-trending-up-down .la-trending-up-down__fork { animation: none !important; } }
`

export function TrendingUpDownIcon({ size = 24, animate, className, ...props }: TrendingUpDownIconProps) {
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
      className={`la-trending-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-trending-up-down__fork" pathLength={1} d="M14.828 14.828 21 21" />
      <path className="la-trending-up-down__head" pathLength={1} d="M21 16v5h-5" />
      <path className="la-trending-up-down__line" pathLength={1} d="m21 3-9 9-4-4-6 6" />
      <path className="la-trending-up-down__head" pathLength={1} d="M21 8V3h-5" />
    </svg>
  )
}

export default TrendingUpDownIcon
