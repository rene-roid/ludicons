import type { SVGProps } from 'react'

export interface RefreshCcwDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Refreshed: the two arrows wind back, then whirl one full turn the way they point and brake smoothly into place; the dot in
// the middle is flung outward by the whirl, rides round with it, and drifts back to the centre as it slows.
const css = `
.la-refresh-ccw-dot__fit, .la-refresh-ccw-dot__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__fit { animation: la-refresh-ccw-dot-fit 1.1s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__spin, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__spin { animation: la-refresh-ccw-dot-spin 1.1s both; }
.la-refresh-ccw-dot:hover .la-refresh-ccw-dot__dot, .la-refresh-ccw-dot.la-on .la-refresh-ccw-dot__dot { animation: la-refresh-ccw-dot-fling 1.1s both; }
@keyframes la-refresh-ccw-dot-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 58% { transform: scale(.86); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-dot-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  86% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  86.1%, 100% { transform: none; }
}
@keyframes la-refresh-ccw-dot-fling {
  0%, 22% { transform: none; animation-timing-function: ease-in-out; }
  42%, 52% { transform: translate(2.9px, -2.9px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-refresh-ccw-dot .la-refresh-ccw-dot__fit, .la-refresh-ccw-dot .la-refresh-ccw-dot__spin, .la-refresh-ccw-dot .la-refresh-ccw-dot__dot { animation: none !important; } }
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
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
          <circle className="la-refresh-ccw-dot__dot" cx="12" cy="12" r="1" />
        </g>
      </g>
    </svg>
  )
}

export default RefreshCcwDotIcon
