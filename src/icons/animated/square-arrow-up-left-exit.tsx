import { type SVGProps } from 'react'

export interface SquareArrowUpLeftExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leaving: the arrow is drawn back inside and the frame closes behind it; then the frame opens again ahead of it and
// the arrow glides out through the gap to its place.
const css = `
.la-square-arrow-up-left-exit .la-square-arrow-up-left-exit__fx-gate { opacity: 0; }
.la-square-arrow-up-left-exit:hover .la-square-arrow-up-left-exit__arrow, .la-square-arrow-up-left-exit.la-on .la-square-arrow-up-left-exit__arrow { animation: la-square-arrow-up-left-exit-arrow 1s both; }
.la-square-arrow-up-left-exit:hover .la-square-arrow-up-left-exit__shaft, .la-square-arrow-up-left-exit.la-on .la-square-arrow-up-left-exit__shaft { animation: la-square-arrow-up-left-exit-shaft 1s both; }
.la-square-arrow-up-left-exit:hover .la-square-arrow-up-left-exit__fx-gate, .la-square-arrow-up-left-exit.la-on .la-square-arrow-up-left-exit__fx-gate { animation: la-square-arrow-up-left-exit-gate 1s both; }
@keyframes la-square-arrow-up-left-exit-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33% { transform: translate(5px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: translate(5.7px, 5.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-arrow-up-left-exit-shaft {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33% { stroke-dasharray: 0.74 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { stroke-dasharray: 0.68 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-square-arrow-up-left-exit-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31%, 41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  60.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-up-left-exit .la-square-arrow-up-left-exit__arrow, .la-square-arrow-up-left-exit .la-square-arrow-up-left-exit__shaft, .la-square-arrow-up-left-exit .la-square-arrow-up-left-exit__fx-gate { animation: none !important; } }
`

export function SquareArrowUpLeftExitIcon({ size = 24, animate, className, ...props }: SquareArrowUpLeftExitIconProps) {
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
      className={`la-square-arrow-up-left-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6" />
      <path className="la-square-arrow-up-left-exit__fx-gate" pathLength={1} d="M13 3H5C4.47 3 3.961 3.211 3.586 3.586" />
      <path className="la-square-arrow-up-left-exit__fx-gate" pathLength={1} d="M3 13V5C3 4.47 3.211 3.961 3.586 3.586" />
      <g className="la-square-arrow-up-left-exit__arrow">
        <path className="la-square-arrow-up-left-exit__shaft" pathLength={1} d="m3 3 9 9" />
        <path d="M3 9V3h6" />
      </g>
    </svg>
  )
}

export default SquareArrowUpLeftExitIcon
