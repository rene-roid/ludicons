import type { SVGProps } from 'react'

export interface Axis3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Into the third dimension: the ticks run back down the z axis into the corner, a flat square jumps out of it, and is
// pulled out along the axis into a solid cube. It is held up to be seen, pushed flat again and back into the
// corner, and the ticks shoot out along the axis again.
const css = `
.la-axis-3d .la-axis-3d__fx-cube { opacity: 0; transform-box: view-box; transform-origin: 5px 19px; }
.la-axis-3d:hover .la-axis-3d__tick-2, .la-axis-3d.la-on .la-axis-3d__tick-2 { animation: la-axis-3d-tick-2 1.3s both; }
.la-axis-3d:hover .la-axis-3d__tick-3, .la-axis-3d.la-on .la-axis-3d__tick-3 { animation: la-axis-3d-tick-3 1.3s both; }
.la-axis-3d:hover .la-axis-3d__fx-cube, .la-axis-3d.la-on .la-axis-3d__fx-cube { animation: la-axis-3d-cube 1.3s both; }
.la-axis-3d:hover .la-axis-3d__fx-cube-back, .la-axis-3d.la-on .la-axis-3d__fx-cube-back { animation: la-axis-3d-cube-back 1.3s both; }
.la-axis-3d:hover .la-axis-3d__fx-cube-edge, .la-axis-3d.la-on .la-axis-3d__fx-cube-edge { animation: la-axis-3d-cube-edge 1.3s both; }
@keyframes la-axis-3d-tick-2 {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  13% { opacity: 1; transform: translate(-4.7px, 4.7px); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: translate(-4.7px, 4.7px); animation-timing-function: steps(1, end); }
  83% { opacity: 1; transform: translate(-4.7px, 4.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-axis-3d-tick-3 {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  13% { opacity: 1; transform: translate(-9.2px, 9.2px); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: translate(-9.2px, 9.2px); animation-timing-function: steps(1, end); }
  83% { opacity: 1; transform: translate(-9.2px, 9.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-axis-3d-cube {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; transform: none; animation-timing-function: linear; }
  73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  83% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  83.1% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-axis-3d-cube-back {
  0% { transform: none; animation-timing-function: linear; }
  29% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  44% { transform: translate(4px, -4px); animation-timing-function: linear; }
  62% { transform: translate(4px, -4px); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  72% { transform: none; }
  100% { transform: none; }
}
@keyframes la-axis-3d-cube-edge {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: linear; }
  29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  72% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-axis-3d .la-axis-3d__tick-2, .la-axis-3d .la-axis-3d__tick-3, .la-axis-3d .la-axis-3d__fx-cube, .la-axis-3d .la-axis-3d__fx-cube-back, .la-axis-3d .la-axis-3d__fx-cube-edge { animation: none !important; } }
`

export function Axis3dIcon({ size = 24, animate, className, ...props }: Axis3dIconProps) {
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
      className={`la-axis-3d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-axis-3d__tick-3" d="M13.5 10.5 15 9" />
      <path d="M4 4v15a1 1 0 0 0 1 1h15" />
      <path d="M4.293 19.707 6 18" />
      <path className="la-axis-3d__tick-2" d="m9 15 1.5-1.5" />
      {/* the cube: a solid front face, and the edges that are pulled out of it */}
      <g className="la-axis-3d__fx-cube">
        <path className="la-axis-3d__fx-cube-back" d="M9 9h6v6" />
        <path className="la-axis-3d__fx-cube-edge" pathLength={1} d="M9 9l4-4" />
        <path className="la-axis-3d__fx-cube-edge" pathLength={1} d="M15 9l4-4" />
        <path className="la-axis-3d__fx-cube-edge" pathLength={1} d="M15 15l4-4" />
        <path className="la-axis-3d__fx-cube-front" fill="currentColor" d="M9 9h6v6H9z" />
      </g>
    </svg>
  )
}

export default Axis3dIcon
