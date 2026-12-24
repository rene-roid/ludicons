import type { SVGProps } from 'react'

export interface StairsArrowUpRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Up the stairs: the flight runs back to its first step and the arrow draws back with it; then it climbs again one
// step at a time, and with every step the arrow reaches further up.
const css = `
.la-stairs-arrow-up-right:hover .la-stairs-arrow-up-right__steps, .la-stairs-arrow-up-right.la-on .la-stairs-arrow-up-right__steps { animation: la-stairs-arrow-up-right-steps 0.9s both; }
.la-stairs-arrow-up-right:hover .la-stairs-arrow-up-right__head, .la-stairs-arrow-up-right.la-on .la-stairs-arrow-up-right__head { animation: la-stairs-arrow-up-right-head 0.9s both; }
.la-stairs-arrow-up-right:hover .la-stairs-arrow-up-right__shaft, .la-stairs-arrow-up-right.la-on .la-stairs-arrow-up-right__shaft { animation: la-stairs-arrow-up-right-shaft 0.9s both; }
@keyframes la-stairs-arrow-up-right-steps {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  24.44%, 30% { stroke-dasharray: 0.158 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.44%, 48.89% { stroke-dasharray: 0.435 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.33%, 67.78% { stroke-dasharray: 0.717 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.11%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-stairs-arrow-up-right-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  24.44%, 30% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.44%, 48.89% { transform: translate(-2.01px, 2.01px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.33%, 67.78% { transform: translate(-1.02px, 1.02px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.11%, 100% { transform: none; }
}
@keyframes la-stairs-arrow-up-right-shaft {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  24.44%, 30% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.44%, 48.89% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.335; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.33%, 67.78% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.17; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.11%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0; }
}
@media (prefers-reduced-motion: reduce) { .la-stairs-arrow-up-right .la-stairs-arrow-up-right__steps, .la-stairs-arrow-up-right .la-stairs-arrow-up-right__head, .la-stairs-arrow-up-right .la-stairs-arrow-up-right__shaft { animation: none !important; } }
`

export function StairsArrowUpRightIcon({ size = 24, animate, className, ...props }: StairsArrowUpRightIconProps) {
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
      className={`la-stairs-arrow-up-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-stairs-arrow-up-right__steps" pathLength={1} d="M2 21h4a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4" />
      <path className="la-stairs-arrow-up-right__shaft" pathLength={1} d="M9 3 3 9" />
      <path className="la-stairs-arrow-up-right__head" d="M5 3h4v4" />
    </svg>
  )
}

export default StairsArrowUpRightIcon
