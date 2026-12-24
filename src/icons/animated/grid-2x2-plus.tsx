import { type SVGProps, useId } from 'react'

export interface Grid2x2PlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cell is added: a lit tile goes round the three cells and slides down into the empty fourth place, where the plus
// shows white on it; after a beat it goes on round, as in grid-2x2, and sinks away in the cell it started from.
const css = `
.la-grid-2x2-plus .la-grid-2x2-plus__fx-tile { transform-box: view-box; transform-origin: 7.5px 21px; transform: scale(0); }
.la-grid-2x2-plus .la-grid-2x2-plus__cover { transform-box: view-box; transform-origin: 7.5px 21px; transform: scale(0); }
.la-grid-2x2-plus:hover .la-grid-2x2-plus__fx-tile, .la-grid-2x2-plus.la-on .la-grid-2x2-plus__fx-tile, .la-grid-2x2-plus:hover .la-grid-2x2-plus__cover, .la-grid-2x2-plus.la-on .la-grid-2x2-plus__cover { animation: la-grid-2x2-plus-tile 1s both; }
.la-grid-2x2-plus:hover .la-grid-2x2-plus__plus, .la-grid-2x2-plus.la-on .la-grid-2x2-plus__plus { animation: la-grid-2x2-plus-plus 1s both; }
@keyframes la-grid-2x2-plus-tile {
  0% { transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 26% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37%, 40% { transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53%, 66% { transform: translate(9px, 0px) scaleX(1.12) scaleY(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 82% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97% { transform: scaleY(0); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: scale(0); }
}
@keyframes la-grid-2x2-plus-plus {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 68% { transform: translate(-1.5px, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-2x2-plus .la-grid-2x2-plus__fx-tile, .la-grid-2x2-plus .la-grid-2x2-plus__cover, .la-grid-2x2-plus .la-grid-2x2-plus__plus { animation: none !important; } }
`

export function Grid2x2PlusIcon({ size = 24, animate, className, ...props }: Grid2x2PlusIconProps) {
  const id = `la-grid-2x2-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-tile`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-grid-2x2-plus__plus" stroke="#000" d="M16 19h6M19 22v-6" />
        </mask>
        <mask id={`${id}-plus`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-grid-2x2-plus__cover" x="3" y="12" width="9" height="9" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-tile)`}>
        <rect className="la-grid-2x2-plus__fx-tile" x="3" y="12" width="9" height="9" rx="1" fill="currentColor" stroke="none" />
      </g>
      <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
      <g mask={`url(#${id}-plus)`}>
        <g className="la-grid-2x2-plus__plus">
          <path d="M16 19h6" />
          <path d="M19 22v-6" />
        </g>
      </g>
    </svg>
  )
}

export default Grid2x2PlusIcon
