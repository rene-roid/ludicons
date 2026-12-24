import type { SVGProps } from 'react'

export interface LensConvexIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Three rays of light run into the lens side by side and are bent together until they meet in one point behind it;
// then they run out after themselves.
const css = `
.la-lens-convex .la-lens-convex__fx-ray { opacity: 0; }
.la-lens-convex:hover .la-lens-convex__fx-ray, .la-lens-convex.la-on .la-lens-convex__fx-ray { animation: la-lens-convex-ray 1s both; }
@keyframes la-lens-convex-ray {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; stroke-dasharray: .001 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43%, 59% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.049; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lens-convex .la-lens-convex__fx-ray { animation: none !important; } }
`

export function LensConvexIcon({ size = 24, animate, className, ...props }: LensConvexIconProps) {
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
      className={`la-lens-convex${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.433 2a1 1 0 0 1 .824.448 18 18 0 0 1 0 19.104 1 1 0 0 1-.824.448h-2.866a1 1 0 0 1-.824-.448 18 18 0 0 1 0-19.104A1 1 0 0 1 10.567 2z" />
      <path className="la-lens-convex__fx-ray" pathLength={1} strokeWidth={1.6} d="M1.4 6.5H12L22.6 12" />
      <path className="la-lens-convex__fx-ray" pathLength={1} strokeWidth={1.6} d="M1.4 12H12L22.6 12" />
      <path className="la-lens-convex__fx-ray" pathLength={1} strokeWidth={1.6} d="M1.4 17.5H12L22.6 12" />
    </svg>
  )
}

export default LensConvexIcon
