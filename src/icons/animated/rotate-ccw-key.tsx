import { type SVGProps } from 'react'

export interface RotateCcwKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The key is changed: the arrow winds back and whirls once round anticlockwise, and the key gives a quarter turn
// with it, as in a lock, and turns back upright. The same move as rotate-ccw.
const css = `
.la-rotate-ccw-key .la-rotate-ccw-key__fit, .la-rotate-ccw-key .la-rotate-ccw-key__spin, .la-rotate-ccw-key .la-rotate-ccw-key__key { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__fit, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__fit { animation: la-rotate-ccw-key-fit 0.94s both; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__spin, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__spin { animation: la-rotate-ccw-key-spin 0.94s both; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__trail, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__trail { animation: la-rotate-ccw-key-trail 0.94s both; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__key, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__key { animation: la-rotate-ccw-key-key 0.94s both; }
@keyframes la-rotate-ccw-key-fit {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.28%, 68.09% { transform: scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.62%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-key-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47% { transform: rotate(40deg); animation-timing-function: cubic-bezier(.45, 0, .15, 1); }
  93.62% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  94.68%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-key-trail {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.47%, 42.55% { stroke-dasharray: 1.05 2; stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.49%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-rotate-ccw-key-key {
  0%, 19.15% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  50%, 57.45% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-ccw-key .la-rotate-ccw-key__fit, .la-rotate-ccw-key .la-rotate-ccw-key__spin, .la-rotate-ccw-key .la-rotate-ccw-key__trail, .la-rotate-ccw-key .la-rotate-ccw-key__key { animation: none !important; } }
`

export function RotateCcwKeyIcon({ size = 24, animate, className, ...props }: RotateCcwKeyIconProps) {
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
      className={`la-rotate-ccw-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-ccw-key__fit">
        <g className="la-rotate-ccw-key__key">
          <path d="M12 7v6" />
          <path d="M12 9h2" />
          <circle cx="12" cy="15" r="2" />
        </g>
        <g className="la-rotate-ccw-key__spin">
          <path className="la-rotate-ccw-key__trail" pathLength={1} d="M3 12a9 9 0 1 0 9-9 9.74 9.74 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </g>
      </g>
    </svg>
  )
}

export default RotateCcwKeyIcon
