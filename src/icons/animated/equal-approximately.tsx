import type { SVGProps } from 'react'

export interface EqualApproximatelyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Near enough: ripples run along the two wavy bars while their lengths try to agree. The top one runs out long and
// the bottom one draws in short, then it is the other way round, and in the end they come out about the same.
const css = `
.la-equal-approximately .la-equal-approximately__fx-wave-1 { opacity: 0; }
.la-equal-approximately .la-equal-approximately__fx-wave-2 { opacity: 0; }
.la-equal-approximately:hover .la-equal-approximately__still, .la-equal-approximately.la-on .la-equal-approximately__still { animation: la-equal-approximately-still 1.2s both; }
.la-equal-approximately:hover .la-equal-approximately__fx-wave-1, .la-equal-approximately.la-on .la-equal-approximately__fx-wave-1 { animation: la-equal-approximately-flow 1.2s both, la-equal-approximately-top 1.2s both; }
.la-equal-approximately:hover .la-equal-approximately__fx-wave-2, .la-equal-approximately.la-on .la-equal-approximately__fx-wave-2 { animation: la-equal-approximately-flow 1.2s both, la-equal-approximately-bottom 1.2s both; }
@keyframes la-equal-approximately-still {
  0%, 1% { opacity: 1; animation-timing-function: steps(1, end); }
  1.1% { opacity: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 1; }
}
@keyframes la-equal-approximately-flow {
  0%, 1% { opacity: 0; transform: translateX(-14px); stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  1.1% { opacity: 1; transform: translateX(-14px); stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, .2, .5, .95); }
  92% { opacity: 1; transform: translateX(14px); stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translateX(14px); stroke-dashoffset: 0; }
}
@keyframes la-equal-approximately-top {
  0%, 2% { stroke-dasharray: 1.0001 9; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  25%, 33% { stroke-dasharray: 1.2287 9; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  57%, 65% { stroke-dasharray: 0.4572 9; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90%, 100% { stroke-dasharray: 1.0001 9; }
}
@keyframes la-equal-approximately-bottom {
  0%, 2% { stroke-dasharray: 1.0001 9; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  25%, 33% { stroke-dasharray: 0.4572 9; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  57%, 65% { stroke-dasharray: 1.2287 9; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90%, 100% { stroke-dasharray: 1.0001 9; }
}
@media (prefers-reduced-motion: reduce) { .la-equal-approximately .la-equal-approximately__still, .la-equal-approximately .la-equal-approximately__fx-wave-1, .la-equal-approximately .la-equal-approximately__fx-wave-2 { animation: none !important; } }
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
      <path className="la-equal-approximately__still" d="M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
      <path className="la-equal-approximately__still" d="M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
      <path className="la-equal-approximately__fx-wave-1" pathLength={4} d="M-9 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
      <path className="la-equal-approximately__fx-wave-2" pathLength={4} d="M-9 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
    </svg>
  )
}

export default EqualApproximatelyIcon
