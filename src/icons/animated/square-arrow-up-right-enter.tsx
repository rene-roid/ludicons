import { type SVGProps } from 'react'

export interface SquareArrowUpRightEnterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going in: the arrow draws back, goes in through the gap to the middle of the square, and the frame closes behind
// it; then the frame opens again and the arrow comes back to its place in the gap.
const css = `
.la-square-arrow-up-right-enter .la-square-arrow-up-right-enter__fx-gate { opacity: 0; }
.la-square-arrow-up-right-enter:hover .la-square-arrow-up-right-enter__arrow, .la-square-arrow-up-right-enter.la-on .la-square-arrow-up-right-enter__arrow { animation: la-square-arrow-up-right-enter-arrow 1s both; }
.la-square-arrow-up-right-enter:hover .la-square-arrow-up-right-enter__fx-gate, .la-square-arrow-up-right-enter.la-on .la-square-arrow-up-right-enter__fx-gate { animation: la-square-arrow-up-right-enter-gate 1s both; }
@keyframes la-square-arrow-up-right-enter-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translate(-0.8px, 0.8px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 60% { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-square-arrow-up-right-enter-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  75.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-up-right-enter .la-square-arrow-up-right-enter__arrow, .la-square-arrow-up-right-enter .la-square-arrow-up-right-enter__fx-gate { animation: none !important; } }
`

export function SquareArrowUpRightEnterIcon({ size = 24, animate, className, ...props }: SquareArrowUpRightEnterIconProps) {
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
      className={`la-square-arrow-up-right-enter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 15.33V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8.67" />
      <path className="la-square-arrow-up-right-enter__fx-gate" pathLength={1} d="M8.67 21H5C4.47 21 3.961 20.789 3.586 20.414" />
      <path className="la-square-arrow-up-right-enter__fx-gate" pathLength={1} d="M3 15.33V19C3 19.53 3.211 20.039 3.586 20.414" />
      <g className="la-square-arrow-up-right-enter__arrow">
        <path d="M13 17v-6H7" />
        <path d="m4 20 9-9" />
      </g>
    </svg>
  )
}

export default SquareArrowUpRightEnterIcon
