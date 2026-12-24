import { type SVGProps } from 'react'

export interface Move3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved in space: all three axes are reeled in to the corner where they meet, loading up solid, then shoot out
// one after another, up, across and in depth, and open out again.
const css = `
.la-move-3d .la-move-3d__fx-ink-up, .la-move-3d .la-move-3d__fx-ink-right { opacity: 0; }
.la-move-3d .la-move-3d__fx-ink-up { transform-box: view-box; transform-origin: 5px 3px; }
.la-move-3d .la-move-3d__fx-ink-right { transform-box: view-box; transform-origin: 21px 19px; }
.la-move-3d:hover .la-move-3d__up, .la-move-3d.la-on .la-move-3d__up { animation: la-move-3d-up 0.86s both; }
.la-move-3d:hover .la-move-3d__right, .la-move-3d.la-on .la-move-3d__right { animation: la-move-3d-right 0.86s both; }
.la-move-3d:hover .la-move-3d__axes, .la-move-3d.la-on .la-move-3d__axes { animation: la-move-3d-axes 0.86s both; }
.la-move-3d:hover .la-move-3d__depth, .la-move-3d.la-on .la-move-3d__depth { animation: la-move-3d-depth 0.86s both; }
.la-move-3d:hover .la-move-3d__fx-ink-up, .la-move-3d.la-on .la-move-3d__fx-ink-up { animation: la-move-3d-ink 0.86s both; }
.la-move-3d:hover .la-move-3d__fx-ink-right, .la-move-3d.la-on .la-move-3d__fx-ink-right { animation: la-move-3d-ink 0.86s both; }
@keyframes la-move-3d-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.42%, 30.81% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  45.93%, 100% { transform: none; }
}
@keyframes la-move-3d-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.42%, 45.93% { transform: translate(-8px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  61.05%, 100% { transform: none; }
}
@keyframes la-move-3d-axes {
  0% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.42%, 30.81% { stroke-dasharray: 0.5 2; stroke-dashoffset: -0.25; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  45.93% { stroke-dasharray: 0.75 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  46.51% { stroke-dasharray: 0.75 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  61.05% { stroke-dasharray: 0.999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.63%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-3d-depth {
  0% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.42%, 56.98% { stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  72.09% { stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72.67%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-move-3d-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  5.81% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.42%, 74.42% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.35% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  95.93%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-move-3d .la-move-3d__up, .la-move-3d .la-move-3d__right, .la-move-3d .la-move-3d__axes, .la-move-3d .la-move-3d__depth, .la-move-3d .la-move-3d__fx-ink-up, .la-move-3d .la-move-3d__fx-ink-right { animation: none !important; } }
`

export function Move3dIcon({ size = 24, animate, className, ...props }: Move3dIconProps) {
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
      className={`la-move-3d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-move-3d__axes" pathLength={1} d="M5 3v16h16" />
      <path className="la-move-3d__depth" pathLength={1} d="m5 19 6-6" />
      <g className="la-move-3d__up">
        <path className="la-move-3d__fx-ink-up" fill="currentColor" stroke="none" d="M2 6l3-3 3 3z" />
        <path d="m2 6 3-3 3 3" />
      </g>
      <g className="la-move-3d__right">
        <path className="la-move-3d__fx-ink-right" fill="currentColor" stroke="none" d="M18 16l3 3-3 3z" />
        <path d="m18 16 3 3-3 3" />
      </g>
    </svg>
  )
}

export default Move3dIcon
