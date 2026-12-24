import type { SVGProps } from 'react'

export interface LoaderCircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tail chases the head: the ring reels itself in from behind to a short bold arc whipping round, then the
// head runs on ahead and the arc pays out into the thin ring again. Two laps, no seam.
const css = `
.la-loader-circle .la-loader-circle__arc { transform-box: view-box; transform-origin: 12px 12px; }
.la-loader-circle:hover .la-loader-circle__arc, .la-loader-circle.la-on .la-loader-circle__arc { animation: la-loader-circle-arc 1.2s both; }
@keyframes la-loader-circle-arc {
  0% { transform: none; stroke-dasharray: 1.05 2; stroke-width: 2.0; animation-timing-function: linear; }
  5% { transform: rotate(14.7deg); stroke-dasharray: 1.024 2; stroke-width: 2.041; animation-timing-function: linear; }
  10% { transform: rotate(56.8deg); stroke-dasharray: 0.95 2; stroke-width: 2.16; animation-timing-function: linear; }
  15% { transform: rotate(121.5deg); stroke-dasharray: 0.836 2; stroke-width: 2.34; animation-timing-function: linear; }
  20% { transform: rotate(201.9deg); stroke-dasharray: 0.701 2; stroke-width: 2.555; animation-timing-function: linear; }
  25% { transform: rotate(290.3deg); stroke-dasharray: 0.561 2; stroke-width: 2.777; animation-timing-function: linear; }
  30% { transform: rotate(378.4deg); stroke-dasharray: 0.437 2; stroke-width: 2.974; animation-timing-function: linear; }
  35% { transform: rotate(459.1deg); stroke-dasharray: 0.346 2; stroke-width: 3.12; animation-timing-function: linear; }
  40% { transform: rotate(526.5deg); stroke-dasharray: 0.3 2; stroke-width: 3.193; animation-timing-function: linear; }
  45% { transform: rotate(579.0deg); stroke-dasharray: 0.301 2; stroke-width: 3.192; animation-timing-function: linear; }
  50% { transform: rotate(621.9deg); stroke-dasharray: 0.33 2; stroke-width: 3.145; animation-timing-function: linear; }
  55% { transform: rotate(655.8deg); stroke-dasharray: 0.385 2; stroke-width: 3.057; animation-timing-function: linear; }
  60% { transform: rotate(680.9deg); stroke-dasharray: 0.461 2; stroke-width: 2.937; animation-timing-function: linear; }
  65% { transform: rotate(698.3deg); stroke-dasharray: 0.552 2; stroke-width: 2.791; animation-timing-function: linear; }
  70% { transform: rotate(709.2deg); stroke-dasharray: 0.652 2; stroke-width: 2.632; animation-timing-function: linear; }
  75% { transform: rotate(715.3deg); stroke-dasharray: 0.754 2; stroke-width: 2.471; animation-timing-function: linear; }
  80% { transform: rotate(718.1deg); stroke-dasharray: 0.849 2; stroke-width: 2.319; animation-timing-function: linear; }
  85% { transform: rotate(719.1deg); stroke-dasharray: 0.932 2; stroke-width: 2.187; animation-timing-function: linear; }
  90% { transform: rotate(719.5deg); stroke-dasharray: 0.996 2; stroke-width: 2.086; animation-timing-function: linear; }
  95% { transform: rotate(719.8deg); stroke-dasharray: 1.036 2; stroke-width: 2.022; animation-timing-function: linear; }
  99.92% { transform: rotate(720deg); stroke-dasharray: 1.05 2; stroke-width: 2.0; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-dasharray: 1.05 2; stroke-width: 2.0; }
}
@media (prefers-reduced-motion: reduce) { .la-loader-circle .la-loader-circle__arc { animation: none !important; } }
`

export function LoaderCircleIcon({ size = 24, animate, className, ...props }: LoaderCircleIconProps) {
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
      className={`la-loader-circle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-loader-circle__arc" pathLength={1} d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}

export default LoaderCircleIcon
