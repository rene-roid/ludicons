import type { SVGProps } from 'react'

export interface LetterZIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, along the top, down the
// slope, along the base; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-z .la-letter-z__fx-ink { opacity: 0; }
.la-letter-z:hover .la-letter-z__thin, .la-letter-z.la-on .la-letter-z__thin { animation: la-letter-z-thin .91s both; }
.la-letter-z:hover .la-letter-z__fx-ink, .la-letter-z.la-on .la-letter-z__fx-ink { animation: la-letter-z-ink .91s both; }
@keyframes la-letter-z-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .52 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-z-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  22.78% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .275 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  45.36% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .725 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-z .la-letter-z__thin, .la-letter-z .la-letter-z__fx-ink { animation: none !important; } }
`

export function LetterZIcon({ size = 24, animate, className, ...props }: LetterZIconProps) {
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
      className={`la-letter-z${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-z__thin" pathLength={1} d="M6 4h11.5a.5.5 0 0 1 .387.817L6.114 19.183a.5.5 0 0 0 .387.817H18" />
      <path className="la-letter-z__fx-ink" pathLength={1} d="M6 4h11.5a.5.5 0 0 1 .387.817L6.114 19.183a.5.5 0 0 0 .387.817H18" />
    </svg>
  )
}

export default LetterZIcon
