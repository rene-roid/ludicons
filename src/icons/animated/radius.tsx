import type { SVGProps } from 'react'

export interface RadiusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pair of compasses: the radius swings back round its centre, rubbing the circle out as it goes, then sweeps all the way
// round again with its end point drawing the circle. The arm's turn and the arc share one clock, so the pen never leaves its line.
const css = `
.la-radius .la-radius__all, .la-radius .la-radius__arm { transform-box: view-box; transform-origin: 12px 12px; }
.la-radius:hover .la-radius__all, .la-radius.la-on .la-radius__all { animation: la-radius-room 1.2s both; }
.la-radius:hover .la-radius__circle, .la-radius.la-on .la-radius__circle { animation: la-radius-draw 1.2s both; }
.la-radius:hover .la-radius__arm, .la-radius.la-on .la-radius__arm { animation: la-radius-sweep 1.2s both; }
@keyframes la-radius-room {
  0% { transform: none; animation-timing-function: ease-out; }
  10%, 84% { transform: scale(0.92); animation-timing-function: ease-out; }
  97%, 100% { transform: none; }
}
@keyframes la-radius-sweep {
  0%, 1% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  35%, 41% { transform: rotate(300deg); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-radius-draw {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.050; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  35%, 41% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.940; animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  90% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.050; animation-timing-function: linear; }
  92%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-radius .la-radius__all, .la-radius .la-radius__circle, .la-radius .la-radius__arm { animation: none !important; } }
`

export function RadiusIcon({ size = 24, animate, className, ...props }: RadiusIconProps) {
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
      className={`la-radius${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-radius__all">
        <path className="la-radius__circle" pathLength={1} d="M20.34 17.52a10 10 0 1 0-2.82 2.82" />
        <g className="la-radius__arm">
          <circle cx="19" cy="19" r="2" />
          <path d="m13.41 13.41 4.18 4.18" />
        </g>
        <circle cx="12" cy="12" r="2" />
      </g>
    </svg>
  )
}

export default RadiusIcon
