import type { SVGProps } from 'react'

export interface CircuitBoardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charged and fired: the current in each trace runs in from the board's edge, the trace emptying behind it, and is
// swallowed by its pad, which lights up solid with a pop; it stays lit a beat, then fires the current back out along
// the trace to the edge and goes dark. The upper trace goes first and the lower one a beat after it. The traces drain
// by dash offset toward the pad's end and are switched off while empty, so no cap dot is left beside the pad.
const css = `
.la-circuit-board .la-circuit-board__pad-up, .la-circuit-board .la-circuit-board__pad-low { transform-box: fill-box; transform-origin: center; }
.la-circuit-board:hover .la-circuit-board__trace-up, .la-circuit-board.la-on .la-circuit-board__trace-up { animation: la-circuit-board-run-up 1s both; }
.la-circuit-board:hover .la-circuit-board__trace-low, .la-circuit-board.la-on .la-circuit-board__trace-low { animation: la-circuit-board-run-low 1s .12s both; }
.la-circuit-board:hover .la-circuit-board__pad-up, .la-circuit-board.la-on .la-circuit-board__pad-up { animation: la-circuit-board-light 1s both; }
.la-circuit-board:hover .la-circuit-board__pad-low, .la-circuit-board.la-on .la-circuit-board__pad-low { animation: la-circuit-board-light 1s .12s both; }
@keyframes la-circuit-board-run-up {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.3, .1, .8, .7); }
  28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; opacity: 1; animation-timing-function: steps(1, end); }
  28.1%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.04; opacity: 0; animation-timing-function: steps(1, end); }
  56.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; opacity: 1; animation-timing-function: cubic-bezier(.35, .35, .5, 1); }
  92%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-circuit-board-run-low {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.3, .1, .8, .7); }
  28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; opacity: 1; animation-timing-function: steps(1, end); }
  28.1%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.99; opacity: 0; animation-timing-function: steps(1, end); }
  56.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; opacity: 1; animation-timing-function: cubic-bezier(.35, .35, .5, 1); }
  92%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-circuit-board-light {
  0%, 27% { fill: none; transform: none; animation-timing-function: steps(1, end); }
  27.1% { fill: currentColor; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 48% { fill: currentColor; transform: scale(1.22); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  56.1%, 100% { fill: none; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circuit-board .la-circuit-board__trace-up, .la-circuit-board .la-circuit-board__trace-low, .la-circuit-board .la-circuit-board__pad-up, .la-circuit-board .la-circuit-board__pad-low { animation: none !important; } }
`

export function CircuitBoardIcon({ size = 24, animate, className, ...props }: CircuitBoardIconProps) {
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
      className={`la-circuit-board${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-circuit-board__trace-up" pathLength={1} d="M11 9h4a2 2 0 0 0 2-2V3" />
      <circle className="la-circuit-board__pad-up" cx="9" cy="9" r="2" />
      <path className="la-circuit-board__trace-low" pathLength={1} d="M7 21v-4a2 2 0 0 1 2-2h4" />
      <circle className="la-circuit-board__pad-low" cx="15" cy="15" r="2" />
    </svg>
  )
}

export default CircuitBoardIcon
