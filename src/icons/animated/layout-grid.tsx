import type { SVGProps } from 'react'

export interface LayoutGridIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tiles turned like meshed cogs: all four wind back a little and make half a turn in their own places, neighbours
// in opposite directions, so the grid opens into a lattice of diamonds and closes again. A square looks the same
// after half a turn, so the grid ends as it began.
const css = `
.la-layout-grid .la-layout-grid__cw { transform-box: fill-box; transform-origin: center; }
.la-layout-grid .la-layout-grid__ccw { transform-box: fill-box; transform-origin: center; }
.la-layout-grid:hover .la-layout-grid__cw, .la-layout-grid.la-on .la-layout-grid__cw { animation: la-layout-grid-cw 0.95s both; }
.la-layout-grid:hover .la-layout-grid__ccw, .la-layout-grid.la-on .la-layout-grid__ccw { animation: la-layout-grid-ccw 0.95s both; }
@keyframes la-layout-grid-cw {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  86%, 99.9% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-layout-grid-ccw {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  86%, 99.9% { transform: rotate(-180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-grid .la-layout-grid__cw, .la-layout-grid .la-layout-grid__ccw { animation: none !important; } }
`

export function LayoutGridIcon({ size = 24, animate, className, ...props }: LayoutGridIconProps) {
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
      className={`la-layout-grid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-layout-grid__cw" width="7" height="7" x="3" y="3" rx="1" />
      <rect className="la-layout-grid__ccw" width="7" height="7" x="14" y="3" rx="1" />
      <rect className="la-layout-grid__cw" width="7" height="7" x="14" y="14" rx="1" />
      <rect className="la-layout-grid__ccw" width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  )
}

export default LayoutGridIcon
