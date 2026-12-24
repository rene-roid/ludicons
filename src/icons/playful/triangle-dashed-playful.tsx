import type { SVGProps } from 'react'

export interface TriangleDashedPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The Bermuda Triangle: a plane flies in over the dashed line, its compass goes wild, and it spirals away to nothing while the
// line on the map runs round it. The line is a stand-in outline whose dashes march a third of the way round (as square-dashed),
// so both handoffs are exact.
const css = `
.la-triangle-dashed-playful { overflow: visible; }
.la-triangle-dashed-playful .la-triangle-dashed-playful__fx-ants, .la-triangle-dashed-playful .la-triangle-dashed-playful__fx-plane { opacity: 0; }
.la-triangle-dashed-playful .la-triangle-dashed-playful__fx-plane { transform-box: view-box; transform-origin: 0 0; }
.la-triangle-dashed-playful:hover .la-triangle-dashed-playful__dashes, .la-triangle-dashed-playful.la-on .la-triangle-dashed-playful__dashes { animation: la-triangle-dashed-playful-hide 1.3s both; }
.la-triangle-dashed-playful:hover .la-triangle-dashed-playful__fx-ants, .la-triangle-dashed-playful.la-on .la-triangle-dashed-playful__fx-ants { animation: la-triangle-dashed-playful-show 1.3s both, la-triangle-dashed-playful-march 1.3s both; }
.la-triangle-dashed-playful:hover .la-triangle-dashed-playful__fly, .la-triangle-dashed-playful.la-on .la-triangle-dashed-playful__fly { animation: la-triangle-dashed-playful-course 1.3s both; }
.la-triangle-dashed-playful:hover .la-triangle-dashed-playful__fx-plane, .la-triangle-dashed-playful.la-on .la-triangle-dashed-playful__fx-plane { animation: la-triangle-dashed-playful-plane-on 1.3s both, la-triangle-dashed-playful-lost 1.3s both; }
@keyframes la-triangle-dashed-playful-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-triangle-dashed-playful-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  97% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-triangle-dashed-playful-march {
  0%, 14% { stroke-dasharray: 4.62 4.1 2 4 2 3.99 4.03 3.97 2 4 2 3.99 4 4.01 2 4 2 4.09; stroke-dashoffset: .22; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { stroke-dasharray: 4 4.01 2 4 2 4.09 4.62 4.1 2 4 2 3.99 4.03 3.97 2 4 2 3.99; stroke-dashoffset: 20.32; }
}
@keyframes la-triangle-dashed-playful-course {
  0%, 3% { transform: translate(12px, 30px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  42% { transform: translate(12px, 14px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-triangle-dashed-playful-plane-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  78% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-triangle-dashed-playful-lost {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78%, 100% { transform: rotate(600deg) scale(.12); }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-dashed-playful .la-triangle-dashed-playful__dashes, .la-triangle-dashed-playful .la-triangle-dashed-playful__fx-ants, .la-triangle-dashed-playful .la-triangle-dashed-playful__fly, .la-triangle-dashed-playful .la-triangle-dashed-playful__fx-plane { animation: none !important; } }
`

export function TriangleDashedPlayfulIcon({ size = 24, animate, className, ...props }: TriangleDashedPlayfulIconProps) {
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
      className={`la-triangle-dashed-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-triangle-dashed-playful__dashes">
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
      <path className="la-triangle-dashed-playful__fx-ants" d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <g className="la-triangle-dashed-playful__fly"><path className="la-triangle-dashed-playful__fx-plane" d="M0-4.4c.8 0 1.2.8 1.2 1.6v1.5l3.7 2.5v1.5L1.2 1.6V3l1.3 1v1.2L0 4.5l-2.5.7V4l1.3-1V1.6l-3.7 1.1V1.2l3.7-2.5v-1.5c0-.8.4-1.6 1.2-1.6z" fill="currentColor" stroke="none" /></g>
    </svg>
  )
}

export default TriangleDashedPlayfulIcon
