import type { SVGProps } from 'react'

export interface Scale3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The scale gizmo in use: both handles are run in, a small solid block pops up in the corner, and each handle stretches it in its own
// direction: up makes it taller, across makes it wider, and the third axis gives it depth. Then the block goes and the axes are back.
const css = `
.la-scale-3d .la-scale-3d__fx-front { opacity: 0; transform: scale(.3); transform-box: view-box; transform-origin: 8.6px 15.4px; }
.la-scale-3d .la-scale-3d__fx-deep, .la-scale-3d .la-scale-3d__fx-edge { opacity: 0; }
.la-scale-3d:hover .la-scale-3d__up, .la-scale-3d.la-on .la-scale-3d__up { animation: la-scale-3d-up 1.3s both; }
.la-scale-3d:hover .la-scale-3d__across, .la-scale-3d.la-on .la-scale-3d__across { animation: la-scale-3d-across 1.3s both; }
.la-scale-3d:hover .la-scale-3d__axes, .la-scale-3d.la-on .la-scale-3d__axes { animation: la-scale-3d-axes 1.3s both; }
.la-scale-3d:hover .la-scale-3d__depth, .la-scale-3d.la-on .la-scale-3d__depth { animation: la-scale-3d-depth 1.3s both; }
.la-scale-3d:hover .la-scale-3d__fx-front, .la-scale-3d.la-on .la-scale-3d__fx-front { animation: la-scale-3d-front 1.3s both; }
.la-scale-3d:hover .la-scale-3d__fx-deep, .la-scale-3d.la-on .la-scale-3d__fx-deep { animation: la-scale-3d-deep 1.3s steps(1, end) both, la-scale-3d-pull 1.3s both; }
.la-scale-3d:hover .la-scale-3d__fx-edge, .la-scale-3d.la-on .la-scale-3d__fx-edge { animation: la-scale-3d-deep 1.3s steps(1, end) both, la-scale-3d-edge 1.3s both; }
@keyframes la-scale-3d-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.31%, 20.77% { transform: translateY(5.4px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  33.08% { transform: none; }
  100% { transform: none; }
}
@keyframes la-scale-3d-across {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.31%, 34.62% { transform: translateX(-5.4px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  46.92% { transform: none; }
  100% { transform: none; }
}
@keyframes la-scale-3d-axes {
  0% { stroke-dasharray: 23.67 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  12.31%, 20.77% { stroke-dasharray: 12.87 60; stroke-dashoffset: -5.4; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  33.08% { stroke-dasharray: 18.27 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  34.62% { stroke-dasharray: 18.27 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  46.92% { stroke-dasharray: 23.67 60; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 23.67 60; stroke-dashoffset: 0; }
}
@keyframes la-scale-3d-depth {
  0% { opacity: 1; stroke-dasharray: 1.1 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  10.77% { opacity: 1; stroke-dasharray: .3 2; animation-timing-function: linear; }
  80% { opacity: 1; stroke-dasharray: .3 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.31%, 100% { opacity: 1; stroke-dasharray: 1.1 2; }
}
@keyframes la-scale-3d-front {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  9.23% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.62%, 20.77% { opacity: 1; transform: scale(.42); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  33.08%, 34.62% { opacity: 1; transform: scale(.42, 1); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  46.92%, 72.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.54% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  81.62%, 100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-scale-3d-deep {
  0% { opacity: 0; }
  49.23% { opacity: 1; }
  71.54%, 100% { opacity: 0; }
}
@keyframes la-scale-3d-pull {
  0%, 49.23% { d: path("M9.4 8.4h6v6.2"); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  59.23%, 66.15% { d: path("M12.6 5.2h6v6.2"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.54%, 100% { d: path("M9.4 8.4h6v6.2"); }
}
@keyframes la-scale-3d-edge {
  0%, 49.23% { stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  59.23%, 66.15% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.54%, 100% { stroke-dasharray: .1 2; }
}
@media (prefers-reduced-motion: reduce) { .la-scale-3d .la-scale-3d__up, .la-scale-3d .la-scale-3d__across, .la-scale-3d .la-scale-3d__axes, .la-scale-3d .la-scale-3d__depth, .la-scale-3d .la-scale-3d__fx-front, .la-scale-3d .la-scale-3d__fx-deep, .la-scale-3d .la-scale-3d__fx-edge { animation: none !important; } }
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
      <path className="la-scale-3d__depth" pathLength={1} d="M5.293 18.707 11 13" />
      <circle className="la-scale-3d__across" cx="19" cy="19" r="2" />
      <circle className="la-scale-3d__up" cx="5" cy="5" r="2" />
      <path className="la-scale-3d__fx-deep" strokeWidth={1.6} d="M12.6 5.2h6v6.2" />
      <path className="la-scale-3d__fx-edge" pathLength={1} strokeWidth={1.6} d="m9.4 8.4 3.2-3.2" />
      <path className="la-scale-3d__fx-edge" pathLength={1} strokeWidth={1.6} d="m15.4 8.4 3.2-3.2" />
      <path className="la-scale-3d__fx-edge" pathLength={1} strokeWidth={1.6} d="m15.4 14.6 3.2-3.2" />
      <rect className="la-scale-3d__fx-front" x="8.6" y="7.6" width="7.6" height="7.8" rx=".6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default Scale3dIcon
