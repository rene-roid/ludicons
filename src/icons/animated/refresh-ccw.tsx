import { type SVGProps } from 'react'

export interface RefreshCcwIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reload: the arrows wind back and gather their tails in, then whirl once round anticlockwise, the tails
// streaming out behind until the ring is whole again.
const css = `
.la-refresh-ccw .la-refresh-ccw__fit, .la-refresh-ccw .la-refresh-ccw__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-ccw:hover .la-refresh-ccw__fit, .la-refresh-ccw.la-on .la-refresh-ccw__fit { animation: la-refresh-ccw-fit 0.94s both; }
.la-refresh-ccw:hover .la-refresh-ccw__spin, .la-refresh-ccw.la-on .la-refresh-ccw__spin { animation: la-refresh-ccw-spin 0.94s both; }
.la-refresh-ccw:hover .la-refresh-ccw__trail, .la-refresh-ccw.la-on .la-refresh-ccw__trail { animation: la-refresh-ccw-trail 0.94s both; }
@keyframes la-refresh-ccw-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-trail {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.5; animation-timing-function: linear; }
  42.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-ccw .la-refresh-ccw__fit, .la-refresh-ccw .la-refresh-ccw__spin, .la-refresh-ccw .la-refresh-ccw__trail { animation: none !important; } }
`

export function RefreshCcwIcon({ size = 24, animate, className, ...props }: RefreshCcwIconProps) {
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
      className={`la-refresh-ccw${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-refresh-ccw__fit">
        <g className="la-refresh-ccw__spin">
          <path className="la-refresh-ccw__trail" pathLength={1} d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path className="la-refresh-ccw__trail" pathLength={1} d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </g>
      </g>
    </svg>
  )
}

export default RefreshCcwIcon
