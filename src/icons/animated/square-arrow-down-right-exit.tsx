import { type SVGProps } from 'react'

export interface SquareArrowDownRightExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leaving: the arrow is drawn back inside and the frame closes behind it; then the frame opens again ahead of it and
// the arrow glides out through the gap to its place.
const css = `
.la-square-arrow-down-right-exit .la-square-arrow-down-right-exit__fx-gate { opacity: 0; }
.la-square-arrow-down-right-exit:hover .la-square-arrow-down-right-exit__arrow, .la-square-arrow-down-right-exit.la-on .la-square-arrow-down-right-exit__arrow { animation: la-square-arrow-down-right-exit-arrow 1s both; }
.la-square-arrow-down-right-exit:hover .la-square-arrow-down-right-exit__shaft, .la-square-arrow-down-right-exit.la-on .la-square-arrow-down-right-exit__shaft { animation: la-square-arrow-down-right-exit-shaft 1s both; }
.la-square-arrow-down-right-exit:hover .la-square-arrow-down-right-exit__fx-gate, .la-square-arrow-down-right-exit.la-on .la-square-arrow-down-right-exit__fx-gate { animation: la-square-arrow-down-right-exit-gate 1s both; }
@keyframes la-square-arrow-down-right-exit-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33% { transform: translate(-5px, -5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: translate(-5.7px, -5.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-right-exit-shaft {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33% { stroke-dasharray: 0.74 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { stroke-dasharray: 0.68 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-square-arrow-down-right-exit-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31%, 41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  60.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-right-exit .la-square-arrow-down-right-exit__arrow, .la-square-arrow-down-right-exit .la-square-arrow-down-right-exit__shaft, .la-square-arrow-down-right-exit .la-square-arrow-down-right-exit__fx-gate { animation: none !important; } }
`

export function SquareArrowDownRightExitIcon({ size = 24, animate, className, ...props }: SquareArrowDownRightExitIconProps) {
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
      className={`la-square-arrow-down-right-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
      <path className="la-square-arrow-down-right-exit__fx-gate" pathLength={1} d="M11 21H19C19.53 21 20.039 20.789 20.414 20.414" />
      <path className="la-square-arrow-down-right-exit__fx-gate" pathLength={1} d="M21 11V19C21 19.53 20.789 20.039 20.414 20.414" />
      <g className="la-square-arrow-down-right-exit__arrow">
        <path className="la-square-arrow-down-right-exit__shaft" pathLength={1} d="m21 21-9-9" />
        <path d="M21 15v6h-6" />
      </g>
    </svg>
  )
}

export default SquareArrowDownRightExitIcon
