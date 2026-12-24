import type { SVGProps } from 'react'

export interface LetterPIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem, then round
// the bowl and back in; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-p .la-letter-p__fx-ink { opacity: 0; }
.la-letter-p:hover .la-letter-p__thin, .la-letter-p.la-on .la-letter-p__thin { animation: la-letter-p-thin .91s both; }
.la-letter-p:hover .la-letter-p__fx-ink, .la-letter-p.la-on .la-letter-p__fx-ink { animation: la-letter-p-ink .91s both; }
@keyframes la-letter-p-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .61 2; stroke-dashoffset: -.44; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-p-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -.64; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: -.64; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30.35% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .41 2; stroke-dashoffset: -.64; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-p .la-letter-p__thin, .la-letter-p .la-letter-p__fx-ink { animation: none !important; } }
`

export function LetterPIcon({ size = 24, animate, className, ...props }: LetterPIconProps) {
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
      className={`la-letter-p${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-p__thin" pathLength={1} d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      <path className="la-letter-p__fx-ink" pathLength={1} d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
    </svg>
  )
}

export default LetterPIcon
