import type { SVGProps } from 'react'

export interface SquareDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Marching ants: like a live selection on a canvas, the dashes march clockwise round the outline, corners bending as they
// turn, and glide to a stop a quarter of the way round, where every dash fits the original pattern again.
// A stand-in outline carries the same dash pattern (it repeats every quarter), so both handoffs are exact.
const css = `
.la-square-dashed .la-square-dashed__fx-ants { opacity: 0; }
.la-square-dashed:hover .la-square-dashed__dashes, .la-square-dashed.la-on .la-square-dashed__dashes { animation: la-square-dashed-hide 1.1s both; }
.la-square-dashed:hover .la-square-dashed__fx-ants, .la-square-dashed.la-on .la-square-dashed__fx-ants { animation: la-square-dashed-show 1.1s both, la-square-dashed-march 1.1s both; }
@keyframes la-square-dashed-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-square-dashed-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-march {
  0%, 1% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  94%, 100% { stroke-dashoffset: -17.1416; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed .la-square-dashed__dashes, .la-square-dashed .la-square-dashed__fx-ants { animation: none !important; } }
`

export function SquareDashedIcon({ size = 24, animate, className, ...props }: SquareDashedIconProps) {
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
      className={`la-square-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-dashed__dashes">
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
      </g>
      <path className="la-square-dashed__fx-ants" strokeDasharray="3.1416 4 1 4 1 4" d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

export default SquareDashedIcon
