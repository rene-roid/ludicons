import { type SVGProps } from 'react'

export interface SquareArrowUpLeftEnterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going in: the arrow draws back, goes in through the gap to the middle of the square, and the frame closes behind
// it; then the frame opens again and the arrow comes back to its place in the gap.
const css = `
.la-square-arrow-up-left-enter .la-square-arrow-up-left-enter__fx-gate { opacity: 0; }
.la-square-arrow-up-left-enter:hover .la-square-arrow-up-left-enter__arrow, .la-square-arrow-up-left-enter.la-on .la-square-arrow-up-left-enter__arrow { animation: la-square-arrow-up-left-enter-arrow 1s both; }
.la-square-arrow-up-left-enter:hover .la-square-arrow-up-left-enter__fx-gate, .la-square-arrow-up-left-enter.la-on .la-square-arrow-up-left-enter__fx-gate { animation: la-square-arrow-up-left-enter-gate 1s both; }
@keyframes la-square-arrow-up-left-enter-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 60% { transform: translate(-3px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-square-arrow-up-left-enter-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  75.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-up-left-enter .la-square-arrow-up-left-enter__arrow, .la-square-arrow-up-left-enter .la-square-arrow-up-left-enter__fx-gate { animation: none !important; } }
`

export function SquareArrowUpLeftEnterIcon({ size = 24, animate, className, ...props }: SquareArrowUpLeftEnterIconProps) {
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
      className={`la-square-arrow-up-left-enter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M15.33 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10.33" />
      <path className="la-square-arrow-up-left-enter__fx-gate" pathLength={1} d="M15.33 21H19C19.53 21 20.039 20.789 20.414 20.414" />
      <path className="la-square-arrow-up-left-enter__fx-gate" pathLength={1} d="M21 15.33V19C21 19.53 20.789 20.039 20.414 20.414" />
      <g className="la-square-arrow-up-left-enter__arrow">
        <path d="M17 11h-6v6" />
        <path d="m20 20-9-9" />
      </g>
    </svg>
  )
}

export default SquareArrowUpLeftEnterIcon
