import { type SVGProps } from 'react'

export interface CircleArrowDownRightExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leaving: the arrow is drawn back inside and the ring closes behind it; then the ring opens again ahead of it and
// the arrow glides out through the gap to its corner.
const css = `
.la-circle-arrow-down-right-exit .la-circle-arrow-down-right-exit__fx-gate { opacity: 0; }
.la-circle-arrow-down-right-exit:hover .la-circle-arrow-down-right-exit__arrow, .la-circle-arrow-down-right-exit.la-on .la-circle-arrow-down-right-exit__arrow { animation: la-circle-arrow-down-right-exit-arrow 1s both; }
.la-circle-arrow-down-right-exit:hover .la-circle-arrow-down-right-exit__shaft, .la-circle-arrow-down-right-exit.la-on .la-circle-arrow-down-right-exit__shaft { animation: la-circle-arrow-down-right-exit-shaft 1s both; }
.la-circle-arrow-down-right-exit:hover .la-circle-arrow-down-right-exit__fx-gate, .la-circle-arrow-down-right-exit.la-on .la-circle-arrow-down-right-exit__fx-gate { animation: la-circle-arrow-down-right-exit-gate 1s both; }
@keyframes la-circle-arrow-down-right-exit-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33% { transform: translate(-5.9px, -5.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: translate(-6.7px, -6.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-circle-arrow-down-right-exit-shaft {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33% { stroke-dasharray: 0.74 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { stroke-dasharray: 0.68 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-circle-arrow-down-right-exit-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31%, 41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  60.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-down-right-exit .la-circle-arrow-down-right-exit__arrow, .la-circle-arrow-down-right-exit .la-circle-arrow-down-right-exit__shaft, .la-circle-arrow-down-right-exit .la-circle-arrow-down-right-exit__fx-gate { animation: none !important; } }
`

export function CircleArrowDownRightExitIcon({ size = 24, animate, className, ...props }: CircleArrowDownRightExitIconProps) {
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
      className={`la-circle-arrow-down-right-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 22a10 10 0 1 1 10-10" />
      <path className="la-circle-arrow-down-right-exit__fx-gate" pathLength={1} d="M12 22A10 10 0 0 0 19.07 19.07" />
      <path className="la-circle-arrow-down-right-exit__fx-gate" pathLength={1} d="M22 12A10 10 0 0 1 19.07 19.07" />
      <g className="la-circle-arrow-down-right-exit__arrow">
        <path className="la-circle-arrow-down-right-exit__shaft" pathLength={1} d="M22 22 12 12" />
        <path d="M22 16v6h-6" />
      </g>
    </svg>
  )
}

export default CircleArrowDownRightExitIcon
