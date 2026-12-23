import type { SVGProps } from 'react'

export interface Grid2x2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A lit tile laps the grid: it switches on in the bottom left cell, darts up, across and down through the other
// three, filling each cell in turn, then slides home under the first one and switches off.
const css = `
.la-grid-2x2 .la-grid-2x2__fx-tile { opacity: 0; }
.la-grid-2x2:hover .la-grid-2x2__fx-tile, .la-grid-2x2.la-on .la-grid-2x2__fx-tile { animation: la-grid-2x2-lap 1.1s both; }
@keyframes la-grid-2x2-lap {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3%, 11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  21%, 29% { opacity: 1; transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  39%, 47% { opacity: 1; transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  57%, 65% { opacity: 1; transform: translate(9px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  75%, 84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-2x2 .la-grid-2x2__fx-tile { animation: none !important; } }
`

export function Grid2x2Icon({ size = 24, animate, className, ...props }: Grid2x2IconProps) {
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
      className={`la-grid-2x2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-grid-2x2__fx-tile" x="3" y="12" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" />
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default Grid2x2Icon
