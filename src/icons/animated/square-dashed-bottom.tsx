import type { SVGProps } from 'react'

export interface SquareDashedBottomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Marching ants: the dashed stretch of the outline sets off from the bottom and runs one whole lap clockwise round the box,
// up the left wall, over the top and down the right. As it runs the dashes spread until they cover half the outline,
// then close up again as it glides back into its place.
// A stand-in outline carries the same dash pattern once round (four extra gaps open from zero), so both handoffs are exact.
const css = `
.la-square-dashed-bottom .la-square-dashed-bottom__fx-ants { opacity: 0; }
.la-square-dashed-bottom:hover .la-square-dashed-bottom__dashes, .la-square-dashed-bottom.la-on .la-square-dashed-bottom__dashes { animation: la-square-dashed-bottom-hide 1.2s both; }
.la-square-dashed-bottom:hover .la-square-dashed-bottom__fx-ants, .la-square-dashed-bottom.la-on .la-square-dashed-bottom__fx-ants { animation: la-square-dashed-bottom-show 1.2s both, la-square-dashed-bottom-spread 1.2s both, la-square-dashed-bottom-march 1.2s both; }
@keyframes la-square-dashed-bottom-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-square-dashed-bottom-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-bottom-march {
  0%, 1% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  94%, 100% { stroke-dashoffset: -68.5664; }
}
@keyframes la-square-dashed-bottom-spread {
  0%, 6% { stroke-dasharray: 1 0 1 0 1 0 1 0 50.5664 4 1 4 1 4; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  38%, 48% { stroke-dasharray: 1 4 1 4 1 4 1 4 34.5664 4 1 4 1 4; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84%, 100% { stroke-dasharray: 1 0 1 0 1 0 1 0 50.5664 4 1 4 1 4; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-bottom .la-square-dashed-bottom__dashes, .la-square-dashed-bottom .la-square-dashed-bottom__fx-ants { animation: none !important; } }
`

export function SquareDashedBottomIcon({ size = 24, animate, className, ...props }: SquareDashedBottomIconProps) {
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
      className={`la-square-dashed-bottom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-dashed-bottom__dashes">
        <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
        <path d="M9 21h1" />
        <path d="M14 21h1" />
      </g>
      <path className="la-square-dashed-bottom__fx-ants" strokeDasharray="1 0 1 0 1 0 1 0 50.5664 4 1 4 1 4" d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2z" />
    </svg>
  )
}

export default SquareDashedBottomIcon
