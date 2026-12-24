import { type SVGProps } from 'react'

export interface Grid2x2CheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Checking the cells off: a lit tile goes through the three cells in turn while the tick is pulled back in the empty
// fourth; then the tick is drawn out and the tile sinks away, done.
const css = `
.la-grid-2x2-check .la-grid-2x2-check__fx-tile { transform-box: view-box; transform-origin: 7.5px 21px; transform: scale(0); }
.la-grid-2x2-check:hover .la-grid-2x2-check__fx-tile, .la-grid-2x2-check.la-on .la-grid-2x2-check__fx-tile { animation: la-grid-2x2-check-tile 1s both; }
.la-grid-2x2-check:hover .la-grid-2x2-check__tick, .la-grid-2x2-check.la-on .la-grid-2x2-check__tick { animation: la-grid-2x2-check-tick 1s both; }
.la-grid-2x2-check:hover .la-grid-2x2-check__grid, .la-grid-2x2-check.la-on .la-grid-2x2-check__grid { animation: la-grid-2x2-check-grid 1s both; }
@keyframes la-grid-2x2-check-tile {
  0% { transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11%, 13% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 30% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 48% { transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 100% { transform: translate(9px, -9px) scaleY(0); }
}
@keyframes la-grid-2x2-check-tick {
  0%, 24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .55; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-grid-2x2-check-grid {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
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
        <rect className="la-grid-2x2-check__fx-tile" x="3" y="12" width="9" height="9" rx="1" fill="currentColor" stroke="none" />
        <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
      </g>
      <path className="la-grid-2x2-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default Grid2x2CheckIcon
