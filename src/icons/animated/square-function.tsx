import { type SVGProps } from 'react'

export interface SquareFunctionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written out: the crossbar is taken off and the f runs back to its foot, then the curve is drawn bold from bottom to top,
// the crossbar is struck through it, and the f settles to its normal weight.
const css = `
.la-square-function:hover .la-square-function__curve, .la-square-function.la-on .la-square-function__curve { animation: la-square-function-curve 0.95s both; }
.la-square-function:hover .la-square-function__bar, .la-square-function.la-on .la-square-function__bar { animation: la-square-function-bar 0.95s both; }
@keyframes la-square-function-curve {
  0%, 5% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  24% { stroke-width: 2px; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  28% { stroke-width: 3px; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56%, 80% { stroke-width: 3px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  100% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-square-function-bar {
  0% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  15% { opacity: 1; stroke-width: 2px; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-width: 3px; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-width: 3px; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 80% { opacity: 1; stroke-width: 3px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  100% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-function .la-square-function__curve, .la-square-function .la-square-function__bar { animation: none !important; } }
`

export function SquareFunctionIcon({ size = 24, animate, className, ...props }: SquareFunctionIconProps) {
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
      className={`la-square-function${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <path className="la-square-function__curve" pathLength={1} d="M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3" />
      <path className="la-square-function__bar" pathLength={1} d="M9 11.2h5.7" />
    </svg>
  )
}

export default SquareFunctionIcon
