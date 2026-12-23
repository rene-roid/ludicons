import type { SVGProps } from 'react'

export interface TriangleDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Marching ants, like square-dashed: the dashes march clockwise round the outline, bending as they turn the corners, and
// glide to a stop a third of the way round. A stand-in outline carries the dashes; its pattern eases from the dashes as
// drawn to the same dashes moved on one side, so both handoffs are exact.
const css = `
.la-triangle-dashed .la-triangle-dashed__fx-ants { opacity: 0; }
.la-triangle-dashed:hover .la-triangle-dashed__dashes, .la-triangle-dashed.la-on .la-triangle-dashed__dashes { animation: la-triangle-dashed-hide 1.1s both; }
.la-triangle-dashed:hover .la-triangle-dashed__fx-ants, .la-triangle-dashed.la-on .la-triangle-dashed__fx-ants { animation: la-triangle-dashed-show 1.1s both, la-triangle-dashed-march 1.1s both; }
@keyframes la-triangle-dashed-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-triangle-dashed-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-triangle-dashed-march {
  0%, 1% { stroke-dasharray: 4.62 4.1 2 4 2 3.99 4.03 3.97 2 4 2 3.99 4 4.01 2 4 2 4.09; stroke-dashoffset: .22; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  94%, 100% { stroke-dasharray: 4 4.01 2 4 2 4.09 4.62 4.1 2 4 2 3.99 4.03 3.97 2 4 2 3.99; stroke-dashoffset: 20.32; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-dashed .la-triangle-dashed__dashes, .la-triangle-dashed .la-triangle-dashed__fx-ants { animation: none !important; } }
`

export function TriangleDashedIcon({ size = 24, animate, className, ...props }: TriangleDashedIconProps) {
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
      className={`la-triangle-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-triangle-dashed__dashes">
        <path d="M10.17 4.193a2 2 0 0 1 3.666.013" />
        <path d="M14 21h2" />
        <path d="m15.874 7.743 1 1.732" />
        <path d="m18.849 12.952 1 1.732" />
        <path d="M21.824 18.18a2 2 0 0 1-1.835 2.824" />
        <path d="M4.024 21a2 2 0 0 1-1.839-2.839" />
        <path d="m5.136 12.952-1 1.732" />
        <path d="M8 21h2" />
        <path d="m8.102 7.743-1 1.732" />
      </g>
      <path className="la-triangle-dashed__fx-ants" d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    </svg>
  )
}

export default TriangleDashedIcon
