import type { SVGProps } from 'react'

export interface PentagonPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The star that hides in every pentagon: a line shoots from corner to corner to corner and closes a five-pointed star, which
// lights up solid and swells to fill the shape, then twirls away into its middle.
const css = `
.la-pentagon-playful .la-pentagon-playful__fx-star { opacity: 0; transform-box: view-box; transform-origin: 12px 12.5px; }
.la-pentagon-playful:hover .la-pentagon-playful__fx-star, .la-pentagon-playful.la-on .la-pentagon-playful__fx-star { animation: la-pentagon-playful-star 1.1s both; }
@keyframes la-pentagon-playful-star {
  0% { opacity: 0; fill: transparent; transform: none; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  3.6% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  11.8% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: 0.21 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  20% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: 0.42 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  28.2% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: 0.63 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  36.4% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: 0.84 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  44.5% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  48.2% { opacity: 1; fill: transparent; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  48.6% { opacity: 1; fill: currentColor; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.5% { opacity: 1; fill: currentColor; transform: scale(1.13); stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.1% { opacity: 1; fill: currentColor; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  75.5% { opacity: 1; fill: currentColor; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  90.9% { opacity: 1; fill: currentColor; transform: scale(.12) rotate(-72deg); stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  91.4% { opacity: 0; fill: currentColor; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; fill: currentColor; transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pentagon-playful .la-pentagon-playful__fx-star { animation: none !important; } }
`

export function PentagonPlayfulIcon({ size = 24, animate, className, ...props }: PentagonPlayfulIconProps) {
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
      className={`la-pentagon-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z" />
      <path className="la-pentagon-playful__fx-star" pathLength={1} d="M12 5.6L16.06 18.08L5.44 10.37L18.56 10.37L7.94 18.08Z" />
    </svg>
  )
}

export default PentagonPlayfulIcon
