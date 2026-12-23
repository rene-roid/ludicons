import type { SVGProps } from 'react'

export interface SquareEqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weighed against each other: the top bar shortens, then grows back while the bottom one shortens in turn, then that one
// grows too until both are exactly as long: equal. Both are cut from their right ends with dashes, like two gauges.
const css = `
.la-square-equal:hover .la-square-equal__top, .la-square-equal.la-on .la-square-equal__top { animation: la-square-equal-top 1.1s both; }
.la-square-equal:hover .la-square-equal__bottom, .la-square-equal.la-on .la-square-equal__bottom { animation: la-square-equal-bottom 1.1s both; }
@keyframes la-square-equal-top {
  0% { stroke-dasharray: 10.6 30; animation-timing-function: ease-in-out; }
  24%, 32% { stroke-dasharray: 2 30; animation-timing-function: ease-in-out; }
  56%, 100% { stroke-dasharray: 10.6 30; }
}
@keyframes la-square-equal-bottom {
  0%, 32% { stroke-dasharray: 10.6 30; animation-timing-function: ease-in-out; }
  56%, 64% { stroke-dasharray: 2 30; animation-timing-function: ease-in-out; }
  90%, 100% { stroke-dasharray: 10.6 30; }
}
@media (prefers-reduced-motion: reduce) { .la-square-equal .la-square-equal__top, .la-square-equal .la-square-equal__bottom { animation: none !important; } }
`

export function SquareEqualIcon({ size = 24, animate, className, ...props }: SquareEqualIconProps) {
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
      className={`la-square-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-equal__top" d="M7 10h10" />
      <path className="la-square-equal__bottom" d="M7 14h10" />
    </svg>
  )
}

export default SquareEqualIcon
