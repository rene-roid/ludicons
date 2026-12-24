import type { SVGProps } from 'react'

export interface PlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more, and one more: the arms tuck in, then grow in two firm clicks until the plus fills its frame, and ease
// back to their own length. The mirror image of minus, which gets shorter in two steps.
const css = `
.la-plus .la-plus__fx-arm { opacity: 0; }
.la-plus:hover .la-plus__bars, .la-plus.la-on .la-plus__bars { animation: la-plus-bars 0.85s both; }
.la-plus:hover .la-plus__fx-arm, .la-plus.la-on .la-plus__fx-arm { animation: la-plus-fx-arm 0.85s both; }
@keyframes la-plus-bars {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-plus-fx-arm {
  0% { opacity: 1; stroke-dasharray: 0.7 3; stroke-dashoffset: -0.15; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.12%, 17.65% { opacity: 1; stroke-dasharray: 0.44 3; stroke-dashoffset: -0.28; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  31.76%, 37.65% { opacity: 1; stroke-dasharray: 0.72 3; stroke-dashoffset: -0.14; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  51.76%, 68.24% { opacity: 1; stroke-dasharray: 0.97 3; stroke-dashoffset: -0.015; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.65% { opacity: 1; stroke-dasharray: 0.7 3; stroke-dashoffset: -0.15; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.7 3; stroke-dashoffset: -0.15; }
}
@media (prefers-reduced-motion: reduce) { .la-plus .la-plus__bars, .la-plus .la-plus__fx-arm { animation: none !important; } }
`

export function PlusIcon({ size = 24, animate, className, ...props }: PlusIconProps) {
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
      className={`la-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-plus__bars">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </g>
      <path className="la-plus__fx-arm" pathLength={1} d="M2 12h20" />
      <path className="la-plus__fx-arm" pathLength={1} d="M12 2v20" />
    </svg>
  )
}

export default PlusIcon
