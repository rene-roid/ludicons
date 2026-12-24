import type { SVGProps } from 'react'

export interface LetterBIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: its ends reel in while the pen is already on its way, down the stem, round the top
// bowl, round the bottom bowl; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-b .la-letter-b__fx-ink { opacity: 0; }
.la-letter-b:hover .la-letter-b__thin, .la-letter-b.la-on .la-letter-b__thin { animation: la-letter-b-thin .91s both; }
.la-letter-b:hover .la-letter-b__fx-ink, .la-letter-b.la-on .la-letter-b__fx-ink { animation: la-letter-b-ink .91s both; }
@keyframes la-letter-b-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .46 2; stroke-dashoffset: -.34; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-b-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -.68; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: -.68; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20.8% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .21 2; stroke-dashoffset: -.47; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40.43% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .58 2; stroke-dashoffset: -.47; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-b .la-letter-b__thin, .la-letter-b .la-letter-b__fx-ink { animation: none !important; } }
`

export function LetterBIcon({ size = 24, animate, className, ...props }: LetterBIconProps) {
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
      className={`la-letter-b${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-b__thin" pathLength={1} d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
      <path className="la-letter-b__fx-ink" pathLength={1} d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
    </svg>
  )
}

export default LetterBIcon
