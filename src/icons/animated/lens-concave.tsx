import type { SVGProps } from 'react'

export interface LensConcaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Three rays of light run into the lens side by side and are bent apart, further and further, behind it; then they
// run out after themselves.
const css = `
.la-lens-concave .la-lens-concave__fx-ray { opacity: 0; }
.la-lens-concave:hover .la-lens-concave__fx-ray, .la-lens-concave.la-on .la-lens-concave__fx-ray { animation: la-lens-concave-ray 1s both; }
@keyframes la-lens-concave-ray {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; stroke-dasharray: .001 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43%, 59% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.049; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lens-concave .la-lens-concave__fx-ray { animation: none !important; } }
`

export function LensConcaveIcon({ size = 24, animate, className, ...props }: LensConcaveIconProps) {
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
      className={`la-lens-concave${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M7 2a1 1 0 0 0-.8 1.6 14 14 0 0 1 0 16.8A1 1 0 0 0 7 22h10a1 1 0 0 0 .8-1.6 14 14 0 0 1 0-16.8A1 1 0 0 0 17 2z" />
      <path className="la-lens-concave__fx-ray" pathLength={1} strokeWidth={1.6} d="M1.4 8.2H12L22.6 2.6" />
      <path className="la-lens-concave__fx-ray" pathLength={1} strokeWidth={1.6} d="M1.4 12H12L22.6 12" />
      <path className="la-lens-concave__fx-ray" pathLength={1} strokeWidth={1.6} d="M1.4 15.8H12L22.6 21.4" />
    </svg>
  )
}

export default LensConcaveIcon
