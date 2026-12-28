import { type SVGProps } from 'react'

export interface TrendingUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The trend is plotted: the arrowhead folds in and the line runs back to its dip, and from there it climbs
// again to a new high, where the arrowhead opens.
const css = `
.la-trending-up:hover .la-trending-up__line, .la-trending-up.la-on .la-trending-up__line { animation: la-trending-up-line 0.95s both; }
.la-trending-up:hover .la-trending-up__head, .la-trending-up.la-on .la-trending-up__head { animation: la-trending-up-head 0.95s both; }
@keyframes la-trending-up-line {
  0%, 8% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  32%, 38% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.425; animation-timing-function: cubic-bezier(.45, 0, .5, .9); }
  76%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-head {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  13% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  74% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.49; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  97%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-trending-up .la-trending-up__line, .la-trending-up .la-trending-up__head { animation: none !important; } }
`

export function TrendingUpIcon({ size = 24, animate, className, ...props }: TrendingUpIconProps) {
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
      className={`la-trending-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-trending-up__head" pathLength={1} d="M16 7h6v6" />
      <path className="la-trending-up__line" pathLength={1} d="m22 7-8.5 8.5-5-5L2 17" />
    </svg>
  )
}

export default TrendingUpIcon
