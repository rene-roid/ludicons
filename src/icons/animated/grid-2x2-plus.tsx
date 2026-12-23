import type { SVGProps } from 'react'

export interface Grid2x2PlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cell is added: a lit tile goes through the three cells in turn, then drops into the empty fourth place and
// becomes a new cell with the plus cut out of it; it sits a beat, then only the plus is left.
const css = `
.la-grid-2x2-plus .la-grid-2x2-plus__fx-tile, .la-grid-2x2-plus .la-grid-2x2-plus__fx-cell { opacity: 0; }
.la-grid-2x2-plus:hover .la-grid-2x2-plus__fx-tile, .la-grid-2x2-plus.la-on .la-grid-2x2-plus__fx-tile { animation: la-grid-2x2-plus-lap 1.1s both; }
.la-grid-2x2-plus:hover .la-grid-2x2-plus__fx-cell, .la-grid-2x2-plus.la-on .la-grid-2x2-plus__fx-cell { animation: la-grid-2x2-plus-add 1.1s both; }
.la-grid-2x2-plus:hover .la-grid-2x2-plus__plus, .la-grid-2x2-plus.la-on .la-grid-2x2-plus__plus { animation: la-grid-2x2-plus-ink 1.1s both; }
@keyframes la-grid-2x2-plus-lap {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3%, 11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  21%, 29% { opacity: 1; transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 47% { opacity: 1; transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  51% { opacity: 1; transform: translate(9px, -7px); animation-timing-function: steps(1, end); }
  51.1%, 100% { opacity: 0; transform: translate(9px, -7px); }
}
@keyframes la-grid-2x2-plus-add {
  0%, 51% { opacity: 0; animation-timing-function: steps(1, end); }
  51.1%, 76% { opacity: 1; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; }
}
@keyframes la-grid-2x2-plus-ink {
  0%, 51% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.1%, 76% { opacity: 0; transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  76.1% { opacity: 1; transform: translate(-2px, -2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-2x2-plus .la-grid-2x2-plus__fx-tile, .la-grid-2x2-plus .la-grid-2x2-plus__fx-cell, .la-grid-2x2-plus .la-grid-2x2-plus__plus { animation: none !important; } }
`

export function Grid2x2PlusIcon({ size = 24, animate, className, ...props }: Grid2x2PlusIconProps) {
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
      className={`la-grid-2x2-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-grid-2x2-plus__fx-tile" x="3" y="12" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" />
      <path className="la-grid-2x2-plus__fx-cell" d="M12 12h9a1 1 0 0 1 1 1v6a3 3 0 0 1-3 3h-6a1 1 0 0 1-1-1zM16 14v2h-2a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0-2h-2v-2a1 1 0 0 0-2 0z" fill="currentColor" fillRule="evenodd" stroke="none" />
      <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
      <g className="la-grid-2x2-plus__plus">
        <path d="M16 19h6" />
        <path d="M19 22v-6" />
      </g>
    </svg>
  )
}

export default Grid2x2PlusIcon
