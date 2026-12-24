import { type SVGProps } from 'react'

export interface SquareArrowDownLeftEnterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going in: the arrow draws back, goes in through the gap to the middle of the square, and the frame closes behind
// it; then the frame opens again and the arrow comes back to its place in the gap.
const css = `
.la-square-arrow-down-left-enter .la-square-arrow-down-left-enter__fx-gate { opacity: 0; }
.la-square-arrow-down-left-enter:hover .la-square-arrow-down-left-enter__arrow, .la-square-arrow-down-left-enter.la-on .la-square-arrow-down-left-enter__arrow { animation: la-square-arrow-down-left-enter-arrow 1s both; }
.la-square-arrow-down-left-enter:hover .la-square-arrow-down-left-enter__fx-gate, .la-square-arrow-down-left-enter.la-on .la-square-arrow-down-left-enter__fx-gate { animation: la-square-arrow-down-left-enter-gate 1s both; }
@keyframes la-square-arrow-down-left-enter-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 60% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-left-enter-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  75.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-left-enter .la-square-arrow-down-left-enter__arrow, .la-square-arrow-down-left-enter .la-square-arrow-down-left-enter__fx-gate { animation: none !important; } }
`

export function SquareArrowDownLeftEnterIcon({ size = 24, animate, className, ...props }: SquareArrowDownLeftEnterIconProps) {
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
      className={`la-square-arrow-down-left-enter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 8.67V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10.33" />
      <path className="la-square-arrow-down-left-enter__fx-gate" pathLength={1} d="M15.33 3H19C19.53 3 20.039 3.211 20.414 3.586" />
      <path className="la-square-arrow-down-left-enter__fx-gate" pathLength={1} d="M21 8.67V5C21 4.47 20.789 3.961 20.414 3.586" />
      <g className="la-square-arrow-down-left-enter__arrow">
        <path d="M11 7v6h6" />
        <path d="m20 4-9 9" />
      </g>
    </svg>
  )
}

export default SquareArrowDownLeftEnterIcon
