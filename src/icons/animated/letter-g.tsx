import type { SVGProps } from 'react'

export interface LetterGIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, round the curve, then up
// and in along the bar; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-g .la-letter-g__fx-ink { opacity: 0; }
.la-letter-g:hover .la-letter-g__thin, .la-letter-g.la-on .la-letter-g__thin { animation: la-letter-g-thin .91s both; }
.la-letter-g:hover .la-letter-g__fx-ink, .la-letter-g.la-on .la-letter-g__fx-ink { animation: la-letter-g-ink .91s both; }
@keyframes la-letter-g-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .58 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-g-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  42.31% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .79 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-g .la-letter-g__thin, .la-letter-g .la-letter-g__fx-ink { animation: none !important; } }
`

export function LetterGIcon({ size = 24, animate, className, ...props }: LetterGIconProps) {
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
      className={`la-letter-g${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-g__thin" pathLength={1} d="M19 6.708a8 8 0 1 0-.526 11.126c.355-.333.526-.811.526-1.299V13a1 1 0 0 0-1-1h-4" />
      <path className="la-letter-g__fx-ink" pathLength={1} d="M19 6.708a8 8 0 1 0-.526 11.126c.355-.333.526-.811.526-1.299V13a1 1 0 0 0-1-1h-4" />
    </svg>
  )
}

export default LetterGIcon
