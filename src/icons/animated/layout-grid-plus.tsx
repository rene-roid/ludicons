import type { SVGProps } from 'react'

export interface LayoutGridPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tile is added: the plus winds up and is punched into the empty corner, a fourth tile pops out there and knocks
// its three neighbours outward, the grid is complete for a beat, and the tile folds back into the plus.
const css = `
.la-layout-grid-plus .la-layout-grid-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-layout-grid-plus .la-layout-grid-plus__fx-tile { transform-box: fill-box; transform-origin: center; opacity: 0; }
.la-layout-grid-plus:hover .la-layout-grid-plus__plus, .la-layout-grid-plus.la-on .la-layout-grid-plus__plus { animation: la-layout-grid-plus-plus 1.1s both; }
.la-layout-grid-plus:hover .la-layout-grid-plus__fx-tile, .la-layout-grid-plus.la-on .la-layout-grid-plus__fx-tile { animation: la-layout-grid-plus-fx-tile 1.1s both; }
.la-layout-grid-plus:hover .la-layout-grid-plus__right, .la-layout-grid-plus.la-on .la-layout-grid-plus__right { animation: la-layout-grid-plus-right 1.1s both; }
.la-layout-grid-plus:hover .la-layout-grid-plus__below, .la-layout-grid-plus.la-on .la-layout-grid-plus__below { animation: la-layout-grid-plus-below 1.1s both; }
.la-layout-grid-plus:hover .la-layout-grid-plus__corner, .la-layout-grid-plus.la-on .la-layout-grid-plus__corner { animation: la-layout-grid-plus-corner 1.1s both; }
@keyframes la-layout-grid-plus-plus {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scale(1.2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { transform: scale(.6); opacity: 1; animation-timing-function: steps(1, end); }
  30.1%, 72% { transform: scale(.2); opacity: 0; animation-timing-function: steps(1, end); }
  72.1% { transform: scale(.2); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97%, 100% { transform: none; opacity: 1; }
}
@keyframes la-layout-grid-plus-fx-tile {
  0%, 30% { transform: scale(.6); opacity: 0; animation-timing-function: steps(1, end); }
  30.1% { transform: scale(.6); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 58% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .8); }
  72% { transform: scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  72.1%, 100% { transform: scale(.6); opacity: 0; }
}
@keyframes la-layout-grid-plus-right {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 44% { transform: translate(0, -1.6px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-layout-grid-plus-below {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 44% { transform: translate(-1.6px, 0); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-layout-grid-plus-corner {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 44% { transform: translate(-1.5px, -1.5px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-grid-plus .la-layout-grid-plus__plus, .la-layout-grid-plus .la-layout-grid-plus__fx-tile, .la-layout-grid-plus .la-layout-grid-plus__right, .la-layout-grid-plus .la-layout-grid-plus__below, .la-layout-grid-plus .la-layout-grid-plus__corner { animation: none !important; } }
`

export function LayoutGridPlusIcon({ size = 24, animate, className, ...props }: LayoutGridPlusIconProps) {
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
      className={`la-layout-grid-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-layout-grid-plus__right" x="14" y="3" width="7" height="7" rx="1" />
      <rect className="la-layout-grid-plus__below" x="3" y="14" width="7" height="7" rx="1" />
      <rect className="la-layout-grid-plus__corner" x="3" y="3" width="7" height="7" rx="1" />
      <g className="la-layout-grid-plus__plus">
        <path d="M15 18h6" />
        <path d="M18 15v6" />
      </g>
      <rect className="la-layout-grid-plus__fx-tile" x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

export default LayoutGridPlusIcon
