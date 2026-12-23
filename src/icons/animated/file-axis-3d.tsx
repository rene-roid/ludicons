import type { SVGProps } from 'react'

export interface FileAxis3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Axes fired from the origin: all three are drawn in while the page is tipped back, the slanted one right into the corner;
// when the page is slapped down up, across and depth shoot out one after another, each well past its
// length, depth clean across the page, before all three ease back to it together.
// The axes are dashed stand-ins that start at the origin, so the slanted one, fully pulled in, hides in the L's corner.
const css = `
.la-file-axis-3d__fx-y, .la-file-axis-3d__fx-x, .la-file-axis-3d__fx-z { opacity: 0; }
.la-file-axis-3d__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-axis-3d:hover .la-file-axis-3d__page, .la-file-axis-3d.la-on .la-file-axis-3d__page { animation: la-file-axis-3d-handle 1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__real, .la-file-axis-3d.la-on .la-file-axis-3d__real { animation: la-file-axis-3d-off 1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__fx-y, .la-file-axis-3d.la-on .la-file-axis-3d__fx-y { animation: la-file-axis-3d-y 1s both, la-file-axis-3d-on 1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__fx-x, .la-file-axis-3d.la-on .la-file-axis-3d__fx-x { animation: la-file-axis-3d-x 1s both, la-file-axis-3d-on 1s both; }
.la-file-axis-3d:hover .la-file-axis-3d__fx-z, .la-file-axis-3d.la-on .la-file-axis-3d__fx-z { animation: la-file-axis-3d-z 1s both, la-file-axis-3d-on 1s both; }
@keyframes la-file-axis-3d-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-file-axis-3d-y {
  0% { stroke-dasharray: .7619 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  20%, 36% { stroke-dasharray: .32 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 80% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { stroke-dasharray: .7619 2; stroke-dashoffset: 0; }
}
@keyframes la-file-axis-3d-x {
  0% { stroke-dasharray: .8889 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  20%, 42% { stroke-dasharray: .32 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 80% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { stroke-dasharray: .8889 2; stroke-dashoffset: 0; }
}
@keyframes la-file-axis-3d-z {
  0% { stroke-dasharray: .6667 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  20%, 50% { stroke-dasharray: .01 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 80% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  100% { stroke-dasharray: .6667 2; stroke-dashoffset: 0; }
}
@keyframes la-file-axis-3d-on {
  0%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-file-axis-3d-off {
  0%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-axis-3d .la-file-axis-3d__page, .la-file-axis-3d .la-file-axis-3d__real, .la-file-axis-3d .la-file-axis-3d__fx-y, .la-file-axis-3d .la-file-axis-3d__fx-x, .la-file-axis-3d .la-file-axis-3d__fx-z { animation: none !important; } }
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
      <g className="la-file-axis-3d__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-axis-3d__real" d="m8 18 4-4" />
        <path className="la-file-axis-3d__real" d="M8 10v8h8" />
        <path className="la-file-axis-3d__fx-y" pathLength={1} d="M8 18V7.5" />
        <path className="la-file-axis-3d__fx-x" pathLength={1} d="M8 18h9" />
        <path className="la-file-axis-3d__fx-z" pathLength={1} d="m8 18 6-6" />
      </g>
    </svg>
  )
}

export default FileAxis3dIcon
