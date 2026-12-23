import type { SVGProps } from 'react'

export interface FileAxis3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// From flat to solid: a square fills the corner of the two flat axes and draws them in, then it is pulled out along the third
// one into a solid cube; it stands there a beat, folds back into the origin, and the axes shoot out again.
// The top and side faces are rectangles held at a constant skew while they grow, so their edges always run along the depth axis.
const css = `
.la-file-axis-3d__fx-cube { transform-box: view-box; transform-origin: 8px 18px; }
.la-file-axis-3d__fx-top { transform-box: view-box; transform-origin: 8.1px 12.9px; }
.la-file-axis-3d__fx-side { transform-box: view-box; transform-origin: 13.1px 17.9px; }
.la-file-axis-3d__fx-front { opacity: 0; }
.la-file-axis-3d__fx-cube, .la-file-axis-3d__fx-top, .la-file-axis-3d__fx-side, .la-file-axis-3d__fx-front { opacity: 0; }
.la-file-axis-3d:hover .la-file-axis-3d__axes, .la-file-axis-3d.la-on .la-file-axis-3d__axes { animation: la-file-axis-3d-axes 1.1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__depth, .la-file-axis-3d.la-on .la-file-axis-3d__depth { animation: la-file-axis-3d-depth 1.1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__fx-cube, .la-file-axis-3d.la-on .la-file-axis-3d__fx-cube { animation: la-file-axis-3d-cube 1.1s both, la-file-axis-3d-show 1.1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__fx-top, .la-file-axis-3d.la-on .la-file-axis-3d__fx-top { animation: la-file-axis-3d-top 1.1s both, la-file-axis-3d-deep 1.1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__fx-side, .la-file-axis-3d.la-on .la-file-axis-3d__fx-side { animation: la-file-axis-3d-side 1.1s both, la-file-axis-3d-deep 1.1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__fx-front, .la-file-axis-3d.la-on .la-file-axis-3d__fx-front { animation: la-file-axis-3d-show 1.1s both; }
@keyframes la-file-axis-3d-axes {
  0%, 10% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 66% { stroke-dasharray: .375 2; stroke-dashoffset: -.3125; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-axis-3d-depth {
  0%, 24% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24.1%, 72% { opacity: 0; stroke-dasharray: .2 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.1% { opacity: 1; stroke-dasharray: .2 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-file-axis-3d-cube {
  0%, 4% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 62% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  74%, 100% { transform: scale(.2); }
}
@keyframes la-file-axis-3d-show {
  0%, 4% { opacity: 0; }
  4.1%, 74% { opacity: 1; }
  74.1%, 100% { opacity: 0; }
}
@keyframes la-file-axis-3d-deep {
  0%, 28% { opacity: 0; }
  28.1%, 74% { opacity: 1; }
  74.1%, 100% { opacity: 0; }
}
@keyframes la-file-axis-3d-top {
  0%, 28% { transform: skewX(-45deg) scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { transform: skewX(-45deg) scaleY(1); }
}
@keyframes la-file-axis-3d-side {
  0%, 28% { transform: skewY(-45deg) scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { transform: skewY(-45deg) scaleX(1); }
}
@media (prefers-reduced-motion: reduce) { .la-file-axis-3d .la-file-axis-3d__axes, .la-file-axis-3d .la-file-axis-3d__depth, .la-file-axis-3d .la-file-axis-3d__fx-cube, .la-file-axis-3d .la-file-axis-3d__fx-top, .la-file-axis-3d .la-file-axis-3d__fx-side, .la-file-axis-3d .la-file-axis-3d__fx-front { animation: none !important; } }
`

export function FileAxis3dIcon({ size = 24, animate, className, ...props }: FileAxis3dIconProps) {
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
      className={`la-file-axis-3d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-axis-3d__depth" pathLength={1} d="m8 18 4-4" />
      <path className="la-file-axis-3d__axes" pathLength={1} d="M8 10v8h8" />
      <g className="la-file-axis-3d__fx-cube" fill="currentColor" stroke="none">
        <path className="la-file-axis-3d__fx-front" d="M7 14h5v5H8a1 1 0 0 1-1-1z" />
        <path className="la-file-axis-3d__fx-top" d="M8.1 9.7h4.4v3.2H8.1z" />
        <path className="la-file-axis-3d__fx-side" d="M13.1 13.5h3.2v4.4h-3.2z" />
      </g>
    </svg>
  )
}

export default FileAxis3dIcon
