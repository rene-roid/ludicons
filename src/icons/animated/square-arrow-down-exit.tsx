import { type SVGProps } from 'react'

export interface SquareArrowDownExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leaving: the arrow is drawn back inside and the frame closes behind it; then the frame opens again ahead of it and
// the arrow glides out through the gap to its place.
const css = `
.la-square-arrow-down-exit .la-square-arrow-down-exit__fx-gate { opacity: 0; }
.la-square-arrow-down-exit:hover .la-square-arrow-down-exit__arrow, .la-square-arrow-down-exit.la-on .la-square-arrow-down-exit__arrow { animation: la-square-arrow-down-exit-arrow 1s both; }
.la-square-arrow-down-exit:hover .la-square-arrow-down-exit__fx-gate, .la-square-arrow-down-exit.la-on .la-square-arrow-down-exit__fx-gate { animation: la-square-arrow-down-exit-gate 1s both; }
@keyframes la-square-arrow-down-exit-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: translate(0px, -4.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-exit-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31%, 41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  60.2%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-exit .la-square-arrow-down-exit__arrow, .la-square-arrow-down-exit .la-square-arrow-down-exit__fx-gate { animation: none !important; } }
`

export function SquareArrowDownExitIcon({ size = 24, animate, className, ...props }: SquareArrowDownExitIconProps) {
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
      className={`la-square-arrow-down-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M17.67 21H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h1.33" />
      <path className="la-square-arrow-down-exit__fx-gate" pathLength={1} d="M6.33 21H12" />
      <path className="la-square-arrow-down-exit__fx-gate" pathLength={1} d="M17.67 21H12" />
      <g className="la-square-arrow-down-exit__arrow">
        <path d="M12 11v10" />
        <path d="m8 17 4 4 4-4" />
      </g>
    </svg>
  )
}

export default SquareArrowDownExitIcon
