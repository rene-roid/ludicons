import type { SVGProps } from 'react'

export interface ParallelogramIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What makes it a parallelogram: it stands up straight into a plain rectangle, holds, and is sheared back over, its sides parallel all the way.
const css = `
.la-parallelogram .la-parallelogram__shape { transform-box: view-box; transform-origin: 12px 12px; }
.la-parallelogram:hover .la-parallelogram__shape, .la-parallelogram.la-on .la-parallelogram__shape { animation: la-parallelogram-shape 0.8s both; }
@keyframes la-parallelogram-shape {
  0% { transform: skewX(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 50% { transform: skewX(18.25deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86% { transform: skewX(0deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-parallelogram .la-parallelogram__shape { animation: none !important; } }
`

export function ParallelogramIcon({ size = 24, animate, className, ...props }: ParallelogramIconProps) {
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
      className={`la-parallelogram${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-parallelogram__shape" d="M21 3a1 1 0 0 1 .95 1.314L16.9 19.627A2 2 0 0 1 15 21H3a1 1 0 0 1-.95-1.314L7.1 4.373A2 2 0 0 1 9 3z" />
    </svg>
  )
}

export default ParallelogramIcon
