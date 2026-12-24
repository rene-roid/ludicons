import { type SVGProps } from 'react'

export interface CheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Done: the long stroke is drawn back down into the corner like a pen being pressed, then flicked out in one go, and
// the tick settles into its place.
const css = `
.la-check .la-check__tick { transform-box: view-box; transform-origin: 9px 17px; }
.la-check:hover .la-check__mark, .la-check.la-on .la-check__mark { animation: la-check-mark 0.8s both; }
.la-check:hover .la-check__tick, .la-check.la-on .la-check__tick { animation: la-check-tick 0.8s both; }
@keyframes la-check-mark {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.25%, 32.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.46; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  56.25%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.25%, 32.5% { transform: translate(-0.4px, 1.6px) rotate(4deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  55% { transform: translate(0.6px, -1.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-check .la-check__mark, .la-check .la-check__tick { animation: none !important; } }
`

export function CheckIcon({ size = 24, animate, className, ...props }: CheckIconProps) {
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
      className={`la-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-check__tick">
        <path className="la-check__mark" pathLength={1} d="M20 6 9 17l-5-5" />
      </g>
    </svg>
  )
}

export default CheckIcon
