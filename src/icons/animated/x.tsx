import type { SVGProps } from 'react'

export interface XIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Closed: the X reaches out a little, draws together to half its size and opens up again. Both strokes move together,
// so it is one X all the way.
const css = `
.la-x .la-x__fx-arm { opacity: 0; }
.la-x:hover .la-x__bars, .la-x.la-on .la-x__bars { animation: la-x-bars 0.8s both; }
.la-x:hover .la-x__fx-arm, .la-x.la-on .la-x__fx-arm { animation: la-x-fx-arm 0.8s both; }
@keyframes la-x-bars {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-x-fx-arm {
  0% { opacity: 1; stroke-dasharray: 0.75 3; stroke-dashoffset: -0.125; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.5% { opacity: 1; stroke-dasharray: 0.95 3; stroke-dashoffset: -0.025; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  42%, 48% { opacity: 1; stroke-dasharray: 0.4 3; stroke-dashoffset: -0.3; animation-timing-function: cubic-bezier(.45, 0, .1, 1); }
  97.5% { opacity: 1; stroke-dasharray: 0.75 3; stroke-dashoffset: -0.125; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0.75 3; stroke-dashoffset: -0.125; }
}
@media (prefers-reduced-motion: reduce) { .la-x .la-x__bars, .la-x .la-x__fx-arm { animation: none !important; } }
`

export function XIcon({ size = 24, animate, className, ...props }: XIconProps) {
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
      className={`la-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-x__bars">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </g>
      <path className="la-x__fx-arm" pathLength={1} d="M20 4 4 20" />
      <path className="la-x__fx-arm" pathLength={1} d="m4 4 16 16" />
    </svg>
  )
}

export default XIcon
