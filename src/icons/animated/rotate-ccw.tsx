import { type SVGProps } from 'react'

export interface RotateCcwIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned round: the arrow winds back and gathers its tail in, then whirls once round anticlockwise, the tail
// streaming out behind until the ring is whole again.
const css = `
.la-rotate-ccw .la-rotate-ccw__fit, .la-rotate-ccw .la-rotate-ccw__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw:hover .la-rotate-ccw__fit, .la-rotate-ccw.la-on .la-rotate-ccw__fit { animation: la-rotate-ccw-fit 0.94s both; }
.la-rotate-ccw:hover .la-rotate-ccw__spin, .la-rotate-ccw.la-on .la-rotate-ccw__spin { animation: la-rotate-ccw-spin 0.94s both; }
.la-rotate-ccw:hover .la-rotate-ccw__trail, .la-rotate-ccw.la-on .la-rotate-ccw__trail { animation: la-rotate-ccw-trail 0.94s both; }
@keyframes la-rotate-ccw-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-trail {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.62; animation-timing-function: linear; }
  42.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-ccw .la-rotate-ccw__fit, .la-rotate-ccw .la-rotate-ccw__spin, .la-rotate-ccw .la-rotate-ccw__trail { animation: none !important; } }
`

export function RotateCcwIcon({ size = 24, animate, className, ...props }: RotateCcwIconProps) {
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
      className={`la-rotate-ccw${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-ccw__fit">
        <g className="la-rotate-ccw__spin">
          <path className="la-rotate-ccw__trail" pathLength={1} d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </g>
      </g>
    </svg>
  )
}

export default RotateCcwIcon
