import type { SVGProps } from 'react'

export interface Grid2x2CheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Checking the cells off: a lit tile goes through the three cells in turn while the tick is pulled back in the
// empty fourth, then the tick flicks out as the last cell goes dark and the grid is knocked a pixel by it.
const css = `
.la-grid-2x2-check .la-grid-2x2-check__fx-tile { opacity: 0; }
.la-grid-2x2-check:hover .la-grid-2x2-check__fx-tile, .la-grid-2x2-check.la-on .la-grid-2x2-check__fx-tile { animation: la-grid-2x2-check-lap 1.1s both; }
.la-grid-2x2-check:hover .la-grid-2x2-check__tick, .la-grid-2x2-check.la-on .la-grid-2x2-check__tick { animation: la-grid-2x2-check-tick 1.1s both; }
.la-grid-2x2-check:hover .la-grid-2x2-check__grid, .la-grid-2x2-check.la-on .la-grid-2x2-check__grid { animation: la-grid-2x2-check-knock 1.1s both; }
@keyframes la-grid-2x2-check-lap {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3%, 11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  21%, 29% { opacity: 1; transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 47% { opacity: 1; transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  50% { opacity: 1; transform: translate(9px, -9px); animation-timing-function: steps(1, end); }
  51%, 100% { opacity: 0; transform: translate(9px, -9px); }
}
@keyframes la-grid-2x2-check-tick {
  0%, 22% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 48% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .52; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-grid-2x2-check-knock {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 66% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-2x2-check .la-grid-2x2-check__fx-tile, .la-grid-2x2-check .la-grid-2x2-check__tick, .la-grid-2x2-check .la-grid-2x2-check__grid { animation: none !important; } }
`

export function Grid2x2CheckIcon({ size = 24, animate, className, ...props }: Grid2x2CheckIconProps) {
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
      className={`la-grid-2x2-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-grid-2x2-check__grid">
        <rect className="la-grid-2x2-check__fx-tile" x="3" y="12" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" />
        <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
      </g>
      <path className="la-grid-2x2-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default Grid2x2CheckIcon
