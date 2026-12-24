import { type SVGProps } from 'react'

export interface RefreshCcwDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reload: the arrows wind back and gather their tails in, then whirl once round anticlockwise, the tails streaming
// out behind until the ring is whole again; the dot in the middle swells with the turn. The same move as
// refresh-ccw.
const css = `
.la-refresh-ccw-dot .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot .la-refresh-ccw-dot__spin, .la-refresh-ccw-dot .la-refresh-ccw-dot__dot { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fit { animation: la-refresh-ccw-dot-fit 0.94s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__spin, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__spin { animation: la-refresh-ccw-dot-spin 0.94s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__trail, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__trail { animation: la-refresh-ccw-dot-trail 0.94s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__dot, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__dot { animation: la-refresh-ccw-dot-dot 0.94s both; }
@keyframes la-refresh-ccw-dot-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-dot-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-dot-trail {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47%, 42.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-refresh-ccw-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.34% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  47.87%, 55.32% { transform: scale(2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-ccw-dot .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot .la-refresh-ccw-dot__spin, .la-refresh-ccw-dot .la-refresh-ccw-dot__trail, .la-refresh-ccw-dot .la-refresh-ccw-dot__dot { animation: none !important; } }
`

export function RefreshCcwDotIcon({ size = 24, animate, className, ...props }: RefreshCcwDotIconProps) {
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
      className={`la-refresh-ccw-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-refresh-ccw-dot__fit">
        <g className="la-refresh-ccw-dot__spin">
          <path className="la-refresh-ccw-dot__trail" pathLength={1} d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path className="la-refresh-ccw-dot__trail" pathLength={1} d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </g>
      </g>
      <circle className="la-refresh-ccw-dot__dot" cx="12" cy="12" r="1" />
    </svg>
  )
}

export default RefreshCcwDotIcon
