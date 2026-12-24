import { type SVGProps } from 'react'

export interface Grid2x2XIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cell is struck out: a lit tile goes through the three cells in turn while the X lifts off, tilted, over the empty
// fourth; it comes back down and the tile sinks away as the grid gives a little under it.
const css = `
.la-grid-2x2-x .la-grid-2x2-x__fx-tile { transform-box: view-box; transform-origin: 7.5px 21px; transform: scale(0); }
.la-grid-2x2-x .la-grid-2x2-x__x { transform-box: view-box; transform-origin: 19px 19px; }
.la-grid-2x2-x:hover .la-grid-2x2-x__fx-tile, .la-grid-2x2-x.la-on .la-grid-2x2-x__fx-tile { animation: la-grid-2x2-x-tile 1s both; }
.la-grid-2x2-x:hover .la-grid-2x2-x__x, .la-grid-2x2-x.la-on .la-grid-2x2-x__x { animation: la-grid-2x2-x-x 1s both; }
.la-grid-2x2-x:hover .la-grid-2x2-x__grid, .la-grid-2x2-x.la-on .la-grid-2x2-x__grid { animation: la-grid-2x2-x-grid 1s both; }
@keyframes la-grid-2x2-x-tile {
  0% { transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11%, 13% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 30% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 48% { transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 100% { transform: translate(9px, -9px) scaleY(0); }
}
@keyframes la-grid-2x2-x-x {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 48% { transform: rotate(-35deg) scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  60%, 100% { transform: none; }
}
@keyframes la-grid-2x2-x-grid {
  0%, 57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-2x2-x .la-grid-2x2-x__fx-tile, .la-grid-2x2-x .la-grid-2x2-x__x, .la-grid-2x2-x .la-grid-2x2-x__grid { animation: none !important; } }
`

export function Grid2x2XIcon({ size = 24, animate, className, ...props }: Grid2x2XIconProps) {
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
      className={`la-grid-2x2-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-grid-2x2-x__grid">
        <rect className="la-grid-2x2-x__fx-tile" x="3" y="12" width="9" height="9" rx="1" fill="currentColor" stroke="none" />
        <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
      </g>
      <g className="la-grid-2x2-x__x">
        <path d="m16.5 16.5 5 5" />
        <path d="m16.5 21.5 5-5" />
      </g>
    </svg>
  )
}

export default Grid2x2XIcon
