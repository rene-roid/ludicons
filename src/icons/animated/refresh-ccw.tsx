import type { SVGProps } from 'react'

export interface RefreshCcwIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Refreshed: the two arrows wind back against their direction, then whirl one full turn the way they point and brake smoothly
// into place. They are drawn in a little while they whirl, so their heads stay inside the frame.
const css = `
.la-refresh-ccw__fit, .la-refresh-ccw__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-ccw:hover .la-refresh-ccw__fit, .la-refresh-ccw.la-on .la-refresh-ccw__fit { animation: la-refresh-ccw-fit 1.1s both; }
.la-refresh-ccw:hover .la-refresh-ccw__spin, .la-refresh-ccw.la-on .la-refresh-ccw__spin { animation: la-refresh-ccw-spin 1.1s both; }
@keyframes la-refresh-ccw-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 58% { transform: scale(.86); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  86% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  86.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-ccw .la-refresh-ccw__fit, .la-refresh-ccw .la-refresh-ccw__spin { animation: none !important; } }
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
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </g>
      </g>
    </svg>
  )
}

export default RefreshCcwIcon
