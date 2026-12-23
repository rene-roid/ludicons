import type { SVGProps } from 'react'

export interface EqualApproximatelyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weighed, roughly: the same scales as equal, but the bars are waves. They tip left, then over to the right, and the waves run
// downhill along the bars each way before it all comes more or less level.
const css = `
.la-equal-approximately .la-equal-approximately__beam { transform-box: view-box; transform-origin: 12px 12px; }
.la-equal-approximately .la-equal-approximately__fx-wave { opacity: 0; }
.la-equal-approximately:hover .la-equal-approximately__beam, .la-equal-approximately.la-on .la-equal-approximately__beam { animation: la-equal-approximately-beam 1.15s both; }
.la-equal-approximately:hover .la-equal-approximately__still, .la-equal-approximately.la-on .la-equal-approximately__still { animation: la-equal-approximately-still 1.15s both; }
.la-equal-approximately:hover .la-equal-approximately__fx-wave, .la-equal-approximately.la-on .la-equal-approximately__fx-wave { animation: la-equal-approximately-wave 1.15s both; }
@keyframes la-equal-approximately-beam {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 32% { transform: rotate(-36deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 66% { transform: rotate(36deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-equal-approximately-still {
  0% { opacity: 1; animation-timing-function: steps(1, start); }
  .1%, 93.9% { opacity: 0; animation-timing-function: steps(1, start); }
  94%, 100% { opacity: 1; }
}
@keyframes la-equal-approximately-wave {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.0001 9; stroke-dashoffset: -1.0; animation-timing-function: steps(1, start); }
  .1% { opacity: 1; transform: none; stroke-dasharray: 1.0001 9; stroke-dashoffset: -1.0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  30% { opacity: 1; transform: translateX(-14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  74% { opacity: 1; transform: translateX(14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: 0; animation-timing-function: steps(1, start); }
  94% { opacity: 1; transform: translateX(14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: 0; animation-timing-function: steps(1, start); }
  94.1%, 100% { opacity: 0; transform: translateX(14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-equal-approximately .la-equal-approximately__beam, .la-equal-approximately .la-equal-approximately__still, .la-equal-approximately .la-equal-approximately__fx-wave { animation: none !important; } }
`

export function EqualApproximatelyIcon({ size = 24, animate, className, ...props }: EqualApproximatelyIconProps) {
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
      className={`la-equal-approximately${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-equal-approximately__beam">
        <path className="la-equal-approximately__still" d="M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        <path className="la-equal-approximately__still" d="M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        <path className="la-equal-approximately__fx-wave" pathLength={4} d="M-9 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        <path className="la-equal-approximately__fx-wave" pathLength={4} d="M-9 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
      </g>
    </svg>
  )
}

export default EqualApproximatelyIcon
