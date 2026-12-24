import type { SVGProps } from 'react'

export interface LetterDIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem, then round
// the bowl and home; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-d .la-letter-d__fx-ink { opacity: 0; }
.la-letter-d:hover .la-letter-d__thin, .la-letter-d.la-on .la-letter-d__thin { animation: la-letter-d-thin .91s both; }
.la-letter-d:hover .la-letter-d__fx-ink, .la-letter-d.la-on .la-letter-d__fx-ink { animation: la-letter-d-ink .91s both; }
@keyframes la-letter-d-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .665 2; stroke-dashoffset: -.385; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-d-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  31.8% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .465 2; stroke-dashoffset: -.585; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-d .la-letter-d__thin, .la-letter-d .la-letter-d__fx-ink { animation: none !important; } }
`

export function LetterDIcon({ size = 24, animate, className, ...props }: LetterDIconProps) {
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
      className={`la-letter-d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-d__thin" pathLength={1} d="M11 4a8 8 0 0 1 0 16H6.406A.406.406 0 0 1 6 19.594V4.406A.406.406 0 0 1 6.406 4z" />
      <path className="la-letter-d__fx-ink" pathLength={1} d="M11 4a8 8 0 0 1 0 16H6.406A.406.406 0 0 1 6 19.594V4.406A.406.406 0 0 1 6.406 4z" />
    </svg>
  )
}

export default LetterDIcon
