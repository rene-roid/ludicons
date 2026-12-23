import type { SVGProps } from 'react'

export interface Grid2x2XIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cell is struck out: a lit tile goes through the three cells in turn while the X lifts off, tilted, over the
// empty fourth; it slams back down, the light goes out and the grid is knocked away from the blow.
const css = `
.la-grid-2x2-x .la-grid-2x2-x__fx-tile { opacity: 0; }
.la-grid-2x2-x .la-grid-2x2-x__x { transform-box: view-box; transform-origin: 19px 19px; }
.la-grid-2x2-x:hover .la-grid-2x2-x__fx-tile, .la-grid-2x2-x.la-on .la-grid-2x2-x__fx-tile { animation: la-grid-2x2-x-lap 1.1s both; }
.la-grid-2x2-x:hover .la-grid-2x2-x__x, .la-grid-2x2-x.la-on .la-grid-2x2-x__x { animation: la-grid-2x2-x-slam 1.1s both; }
.la-grid-2x2-x:hover .la-grid-2x2-x__grid, .la-grid-2x2-x.la-on .la-grid-2x2-x__grid { animation: la-grid-2x2-x-knock 1.1s both; }
@keyframes la-grid-2x2-x-lap {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3%, 11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  21%, 29% { opacity: 1; transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 47% { opacity: 1; transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  50% { opacity: 1; transform: translate(9px, -9px); animation-timing-function: steps(1, end); }
  51%, 100% { opacity: 0; transform: translate(9px, -9px); }
}
@keyframes la-grid-2x2-x-slam {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38%, 46% { transform: rotate(-35deg) scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 100% { transform: none; }
}
@keyframes la-grid-2x2-x-knock {
  0%, 51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55%, 64% { transform: translate(-1.5px, -1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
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
        <rect className="la-grid-2x2-x__fx-tile" x="3" y="12" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" />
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
