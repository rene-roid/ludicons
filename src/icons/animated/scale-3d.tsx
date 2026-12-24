import { type SVGProps } from 'react'

export interface Scale3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scaled on each axis: both handles and the depth line are run in to the corner; then one handle stretches its axis up, the other stretches
// its axis across, and the third runs out in depth.
const css = `
.la-scale-3d:hover .la-scale-3d__high, .la-scale-3d.la-on .la-scale-3d__high { animation: la-scale-3d-high 0.82s both; }
.la-scale-3d:hover .la-scale-3d__wide, .la-scale-3d.la-on .la-scale-3d__wide { animation: la-scale-3d-wide 0.82s both; }
.la-scale-3d:hover .la-scale-3d__axes, .la-scale-3d.la-on .la-scale-3d__axes { animation: la-scale-3d-axes 0.82s both; }
.la-scale-3d:hover .la-scale-3d__depth, .la-scale-3d.la-on .la-scale-3d__depth { animation: la-scale-3d-depth 0.82s both; }
@keyframes la-scale-3d-high {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 29.27% { transform: translateY(7px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.44%, 100% { transform: none; }
}
@keyframes la-scale-3d-wide {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 47.56% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  70.73%, 100% { transform: none; }
}
@keyframes la-scale-3d-axes {
  0% { stroke-dasharray: 24 100; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 29.27% { stroke-dasharray: 9.6 100; stroke-dashoffset: -7; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  47.56% { stroke-dasharray: 16.4 100; stroke-dashoffset: -.1; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  70.73%, 100% { stroke-dasharray: 24 100; stroke-dashoffset: 0; }
}
@keyframes la-scale-3d-depth {
  0% { stroke-dasharray: 8.2 100; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.39%, 65.85% { stroke-dasharray: 2.8 100; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  89.02%, 100% { stroke-dasharray: 8.2 100; }
}
@media (prefers-reduced-motion: reduce) { .la-scale-3d .la-scale-3d__high, .la-scale-3d .la-scale-3d__wide, .la-scale-3d .la-scale-3d__axes, .la-scale-3d .la-scale-3d__depth { animation: none !important; } }
`

export function Scale3dIcon({ size = 24, animate, className, ...props }: Scale3dIconProps) {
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
      className={`la-scale-3d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scale-3d__axes" d="M5 7v11a1 1 0 0 0 1 1h11" />
      <path className="la-scale-3d__depth" d="M5.293 18.707 11 13" />
      <circle className="la-scale-3d__wide" cx="19" cy="19" r="2" />
      <circle className="la-scale-3d__high" cx="5" cy="5" r="2" />
    </svg>
  )
}

export default Scale3dIcon
