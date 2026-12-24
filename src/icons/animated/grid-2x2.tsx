import { type SVGProps } from 'react'

export interface Grid2x2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A lit tile laps the grid: it rises in the bottom left cell, slides up, across and down through the other three,
// comes home under the first one and sinks away through the floor it came from.
const css = `
.la-grid-2x2 .la-grid-2x2__fx-tile { transform-box: view-box; transform-origin: 7.5px 21px; transform: scale(0); }
.la-grid-2x2:hover .la-grid-2x2__fx-tile, .la-grid-2x2.la-on .la-grid-2x2__fx-tile { animation: la-grid-2x2-tile 1s both; }
@keyframes la-grid-2x2-tile {
  0% { transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11%, 13% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 30% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 48% { transform: translate(9px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61%, 65% { transform: translate(9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 81% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: scaleY(0); }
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
      <rect className="la-grid-2x2__fx-tile" x="3" y="12" width="9" height="9" rx="1" fill="currentColor" stroke="none" />
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default Grid2x2Icon
