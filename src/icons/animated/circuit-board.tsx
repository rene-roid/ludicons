import type { SVGProps } from 'react'

export interface CircuitBoardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Powered up: a bead of current appears on the lower trace just inside the board's edge, races up and along the trace
// into its pad, and the pad lights up solid with a pop as the bead is swallowed; a beat later a second bead runs in
// from the top edge along the upper trace into the other pad, which lights up too. Both stay lit a moment and switch
// off together. The beads ride the traces with offset-path (each trace's path reversed, so they run from the edge in,
// and carried on to the pad's centre; they start 14% in, clear of the border); the pads light by switching their fill on and off in one step.
const css = `
.la-circuit-board .la-circuit-board__fx-bead-low, .la-circuit-board .la-circuit-board__fx-bead-up { offset-rotate: 0deg; offset-anchor: 0 0; transform-box: view-box; transform-origin: 0 0; transform: scale(0); }
.la-circuit-board .la-circuit-board__fx-bead-low { offset-path: path('M7 21V17A2 2 0 0 1 9 15H15'); }
.la-circuit-board .la-circuit-board__fx-bead-up { offset-path: path('M17 3V7A2 2 0 0 1 15 9H9'); }
.la-circuit-board .la-circuit-board__pad-low, .la-circuit-board .la-circuit-board__pad-up { transform-box: fill-box; transform-origin: center; }
.la-circuit-board:hover .la-circuit-board__fx-bead-low, .la-circuit-board.la-on .la-circuit-board__fx-bead-low { animation: la-circuit-board-pop-low 1.2s both, la-circuit-board-run-low 1.2s both; }
.la-circuit-board:hover .la-circuit-board__fx-bead-up, .la-circuit-board.la-on .la-circuit-board__fx-bead-up { animation: la-circuit-board-pop-up 1.2s both, la-circuit-board-run-up 1.2s both; }
.la-circuit-board:hover .la-circuit-board__pad-low, .la-circuit-board.la-on .la-circuit-board__pad-low { animation: la-circuit-board-light-low 1.2s both; }
.la-circuit-board:hover .la-circuit-board__pad-up, .la-circuit-board.la-on .la-circuit-board__pad-up { animation: la-circuit-board-light-up 1.2s both; }
@keyframes la-circuit-board-pop-low {
  0%, 2% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9%, 37% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 100% { transform: scale(0); }
}
@keyframes la-circuit-board-run-low {
  0%, 4% { offset-distance: 14%; animation-timing-function: cubic-bezier(.4, .1, .6, 1); }
  39%, 100% { offset-distance: 100%; }
}
@keyframes la-circuit-board-pop-up {
  0%, 18% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25%, 53% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 100% { transform: scale(0); }
}
@keyframes la-circuit-board-run-up {
  0%, 20% { offset-distance: 14%; animation-timing-function: cubic-bezier(.4, .1, .6, 1); }
  55%, 100% { offset-distance: 100%; }
}
@keyframes la-circuit-board-light-low {
  0%, 38% { fill: none; transform: none; animation-timing-function: steps(1, end); }
  39% { fill: currentColor; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { fill: currentColor; transform: scale(1.1); animation-timing-function: ease-in-out; }
  56% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  84%, 100% { fill: none; transform: none; }
}
@keyframes la-circuit-board-light-up {
  0%, 54% { fill: none; transform: none; animation-timing-function: steps(1, end); }
  55% { fill: currentColor; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { fill: currentColor; transform: scale(1.1); animation-timing-function: ease-in-out; }
  70% { fill: currentColor; transform: none; animation-timing-function: steps(1, end); }
  84%, 100% { fill: none; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circuit-board .la-circuit-board__fx-bead-low, .la-circuit-board .la-circuit-board__fx-bead-up, .la-circuit-board .la-circuit-board__pad-low, .la-circuit-board .la-circuit-board__pad-up { animation: none !important; } }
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
      <path d="M11 9h4a2 2 0 0 0 2-2V3" />
      <circle className="la-circuit-board__pad-up" cx="9" cy="9" r="2" />
      <path d="M7 21v-4a2 2 0 0 1 2-2h4" />
      <circle className="la-circuit-board__pad-low" cx="15" cy="15" r="2" />
      {/* the beads of current: only exist while they run */}
      <circle className="la-circuit-board__fx-bead-low" r="2.5" fill="currentColor" stroke="none" />
      <circle className="la-circuit-board__fx-bead-up" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CircuitBoardIcon
