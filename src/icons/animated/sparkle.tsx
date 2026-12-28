import { type SVGProps } from 'react'

export interface SparkleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Twinkling, like the big star of sparkles: it catches the light with a smooth quarter turn, and as it stops
// four short glints fly off between its points.
const css = `
.la-sparkle .la-sparkle__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-sparkle .la-sparkle__fx-ray { opacity: 0; }
.la-sparkle:hover .la-sparkle__body, .la-sparkle.la-on .la-sparkle__body { animation: la-sparkle-body 1s both; }
.la-sparkle:hover .la-sparkle__fx-ray, .la-sparkle.la-on .la-sparkle__fx-ray { animation: la-sparkle-fx-ray 1s both; }
@keyframes la-sparkle-body {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .75, .5); }
  28% { transform: rotate(45deg) scale(.78); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.25, .5, .4, 1); }
  56% { transform: rotate(90deg); stroke-width: 2px; animation-timing-function: steps(1, end); }
  56.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sparkle-fx-ray {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  60%, 66% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .8); }
  88% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-sparkle .la-sparkle__body, .la-sparkle .la-sparkle__fx-ray { animation: none !important; } }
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
      <path className="la-sparkle__fx-ray" pathLength={1} d="M7 7 4 4" />
      <path className="la-sparkle__fx-ray" pathLength={1} d="M17 7 20 4" />
      <path className="la-sparkle__fx-ray" pathLength={1} d="M17 17 20 20" />
      <path className="la-sparkle__fx-ray" pathLength={1} d="M7 17 4 20" />
      <path className="la-sparkle__body" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
    </svg>
  )
}

export default SparkleIcon
