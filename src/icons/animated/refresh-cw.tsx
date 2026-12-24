import { type SVGProps } from 'react'

export interface RefreshCwIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reload: the arrows wind back and gather their tails in, then whirl once round clockwise, the tails streaming
// out behind until the ring is whole again.
const css = `
.la-refresh-cw .la-refresh-cw__fit, .la-refresh-cw .la-refresh-cw__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-cw:hover .la-refresh-cw__fit, .la-refresh-cw.la-on .la-refresh-cw__fit { animation: la-refresh-cw-fit 0.94s both; }
.la-refresh-cw:hover .la-refresh-cw__spin, .la-refresh-cw.la-on .la-refresh-cw__spin { animation: la-refresh-cw-spin 0.94s both; }
.la-refresh-cw:hover .la-refresh-cw__trail, .la-refresh-cw.la-on .la-refresh-cw__trail { animation: la-refresh-cw-trail 0.94s both; }
@keyframes la-refresh-cw-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-refresh-cw-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-refresh-cw-trail {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.5; animation-timing-function: linear; }
  42.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-cw .la-refresh-cw__fit, .la-refresh-cw .la-refresh-cw__spin, .la-refresh-cw .la-refresh-cw__trail { animation: none !important; } }
`

export function RefreshCwIcon({ size = 24, animate, className, ...props }: RefreshCwIconProps) {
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
      className={`la-refresh-cw${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-refresh-cw__fit">
        <g className="la-refresh-cw__spin">
          <path className="la-refresh-cw__trail" pathLength={1} d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path className="la-refresh-cw__trail" pathLength={1} d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </g>
      </g>
    </svg>
  )
}

export default RefreshCwIcon
