import type { SVGProps } from 'react'

export interface SquareDashedPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added for real: the plus is pressed in small, then springs open, its arms shooting out toward the walls, and the push seals
// the placeholder: every dash of the outline stretches to the next and the box is whole. It holds, then the plus draws
// back in and the outline breaks into dashes again.
// The joins are twelve stand-ins, one per gap, each growing out of the round cap of the dash before it.
const css = `
.la-square-dashed-plus .la-square-dashed-plus__across { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dashed-plus .la-square-dashed-plus__down { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dashed-plus .la-square-dashed-plus__fx-gap { opacity: 0; }
.la-square-dashed-plus:hover .la-square-dashed-plus__across, .la-square-dashed-plus.la-on .la-square-dashed-plus__across { animation: la-square-dashed-plus-across 1.15s both; }
.la-square-dashed-plus:hover .la-square-dashed-plus__down, .la-square-dashed-plus.la-on .la-square-dashed-plus__down { animation: la-square-dashed-plus-down 1.15s both; }
.la-square-dashed-plus:hover .la-square-dashed-plus__fx-gap, .la-square-dashed-plus.la-on .la-square-dashed-plus__fx-gap { animation: la-square-dashed-plus-seal 1.15s both; }
@keyframes la-square-dashed-plus-across {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 27% { transform: scaleX(0.7); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  40%, 58% { transform: scaleX(1.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-dashed-plus-down {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 27% { transform: scaleY(0.7); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  40%, 58% { transform: scaleY(1.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-dashed-plus-seal {
  0%, 31% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  32% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  46%, 62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-plus .la-square-dashed-plus__across, .la-square-dashed-plus .la-square-dashed-plus__down, .la-square-dashed-plus .la-square-dashed-plus__fx-gap { animation: none !important; } }
`

export function SquareDashedPlusIcon({ size = 24, animate, className, ...props }: SquareDashedPlusIconProps) {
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
      className={`la-square-dashed-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 19a2 2 0 0 1-2 2" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M9 3h1" />
      <path d="M9 21h1" />
      <path d="M14 3h1" />
      <path d="M14 21h1" />
      <path d="M3 9v1" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M21 14v1" />
      <path className="la-square-dashed-plus__across" d="M8 12h8" />
      <path className="la-square-dashed-plus__down" d="M12 8v8" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M5 3h4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M10 3h4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M15 3h4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M21 5v4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M21 10v4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M21 15v4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M19 21h-4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M14 21h-4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M9 21h-4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M3 19v-4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M3 14v-4" />
      <path className="la-square-dashed-plus__fx-gap" pathLength={1} d="M3 9v-4" />
    </svg>
  )
}

export default SquareDashedPlusIcon
