import type { SVGProps } from 'react'

export interface SparkleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A glint: the sparkle turns onto its corners and draws in, then whirls upright, lit solid, and flashes: four rays
// shoot out between its arms; then its light fades into its middle.
const css = `
.la-sparkle .la-sparkle__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-sparkle .la-sparkle__fx-lit { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-sparkle .la-sparkle__fx-ray { opacity: 0; }
.la-sparkle:hover .la-sparkle__body, .la-sparkle.la-on .la-sparkle__body { animation: la-sparkle-body 1.05s both; }
.la-sparkle:hover .la-sparkle__fx-lit, .la-sparkle.la-on .la-sparkle__fx-lit { animation: la-sparkle-lit 1.05s both; }
.la-sparkle:hover .la-sparkle__fx-ray, .la-sparkle.la-on .la-sparkle__fx-ray { animation: la-sparkle-ray 1.05s both; }
@keyframes la-sparkle-body {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 28% { transform: rotate(-45deg) scale(.66); stroke-width: 2.7px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sparkle-lit {
  0%, 28% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  86%, 100% { transform: scale(0); }
}
@keyframes la-sparkle-ray {
  0%, 37% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 56% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  68% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  68.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-sparkle .la-sparkle__body, .la-sparkle .la-sparkle__fx-lit, .la-sparkle .la-sparkle__fx-ray { animation: none !important; } }
`

export function SparkleIcon({ size = 24, animate, className, ...props }: SparkleIconProps) {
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
      className={`la-sparkle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-sparkle__fx-ray" pathLength={1} d="M7 7 3.6 3.6" />
      <path className="la-sparkle__fx-ray" pathLength={1} d="M17 7 20.4 3.6" />
      <path className="la-sparkle__fx-ray" pathLength={1} d="M17 17 20.4 20.4" />
      <path className="la-sparkle__fx-ray" pathLength={1} d="M7 17 3.6 20.4" />
      <g className="la-sparkle__body">
        <path className="la-sparkle__fx-lit" fill="currentColor" stroke="none" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      </g>
    </svg>
  )
}

export default SparkleIcon
