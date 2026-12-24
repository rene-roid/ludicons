import type { SVGProps } from 'react'

export interface StairsArrowDownLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Down the stairs: the flight runs back to its top step and the arrow draws back with it; then it comes down again
// one step at a time, and with every step the arrow reaches further down.
const css = `
.la-stairs-arrow-down-left:hover .la-stairs-arrow-down-left__steps, .la-stairs-arrow-down-left.la-on .la-stairs-arrow-down-left__steps { animation: la-stairs-arrow-down-left-steps 0.9s both; }
.la-stairs-arrow-down-left:hover .la-stairs-arrow-down-left__head, .la-stairs-arrow-down-left.la-on .la-stairs-arrow-down-left__head { animation: la-stairs-arrow-down-left-head 0.9s both; }
.la-stairs-arrow-down-left:hover .la-stairs-arrow-down-left__shaft, .la-stairs-arrow-down-left.la-on .la-stairs-arrow-down-left__shaft { animation: la-stairs-arrow-down-left-shaft 0.9s both; }
@keyframes la-stairs-arrow-down-left-steps {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  24.44%, 30% { stroke-dasharray: 0.158 2; stroke-dashoffset: -0.872; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.44%, 48.89% { stroke-dasharray: 0.435 2; stroke-dashoffset: -0.595; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.33%, 67.78% { stroke-dasharray: 0.717 2; stroke-dashoffset: -0.313; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.11%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-stairs-arrow-down-left-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  24.44%, 30% { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.44%, 48.89% { transform: translate(2.01px, -2.01px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.33%, 67.78% { transform: translate(1.02px, -1.02px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.11%, 100% { transform: none; }
}
@keyframes la-stairs-arrow-down-left-shaft {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  24.44%, 30% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.44%, 48.89% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.335; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.33%, 67.78% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.17; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.11%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0; }
}
@media (prefers-reduced-motion: reduce) { .la-stairs-arrow-down-left .la-stairs-arrow-down-left__steps, .la-stairs-arrow-down-left .la-stairs-arrow-down-left__head, .la-stairs-arrow-down-left .la-stairs-arrow-down-left__shaft { animation: none !important; } }
`

export function StairsArrowDownLeftIcon({ size = 24, animate, className, ...props }: StairsArrowDownLeftIconProps) {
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
      className={`la-stairs-arrow-down-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-stairs-arrow-down-left__steps" pathLength={1} d="M2 21h4a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4" />
      <path className="la-stairs-arrow-down-left__shaft" pathLength={1} d="m3 9 6-6" />
      <path className="la-stairs-arrow-down-left__head" d="M7 9H3V5" />
    </svg>
  )
}

export default StairsArrowDownLeftIcon
