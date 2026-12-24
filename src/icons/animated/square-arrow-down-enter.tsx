import { type SVGProps } from 'react'

export interface SquareArrowDownEnterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going in: the arrow draws back, goes in through the gap to the middle of the square, and the frame closes behind
// it; then the frame opens again and the arrow comes back to its place in the gap.
const css = `
.la-square-arrow-down-enter .la-square-arrow-down-enter__fx-gate { opacity: 0; }
.la-square-arrow-down-enter:hover .la-square-arrow-down-enter__arrow, .la-square-arrow-down-enter.la-on .la-square-arrow-down-enter__arrow { animation: la-square-arrow-down-enter-arrow 1s both; }
.la-square-arrow-down-enter:hover .la-square-arrow-down-enter__fx-gate, .la-square-arrow-down-enter.la-on .la-square-arrow-down-enter__fx-gate { animation: la-square-arrow-down-enter-gate 1s both; }
@keyframes la-square-arrow-down-enter-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 60% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-enter-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  75.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-enter .la-square-arrow-down-enter__arrow, .la-square-arrow-down-enter .la-square-arrow-down-enter__fx-gate { animation: none !important; } }
`

export function SquareArrowDownEnterIcon({ size = 24, animate, className, ...props }: SquareArrowDownEnterIconProps) {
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
      className={`la-square-arrow-down-enter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3" />
      <path className="la-square-arrow-down-enter__fx-gate" pathLength={1} d="M8 3H12" />
      <path className="la-square-arrow-down-enter__fx-gate" pathLength={1} d="M16 3H12" />
      <g className="la-square-arrow-down-enter__arrow">
        <path d="M12 3v10" />
        <path d="m8 9 4 4 4-4" />
      </g>
    </svg>
  )
}

export default SquareArrowDownEnterIcon
