import type { SVGProps } from 'react'

export interface LetterFIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem, then out
// along the long arm and the short one; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-f .la-letter-f__fx-ink1, .la-letter-f .la-letter-f__fx-ink2 { opacity: 0; }
.la-letter-f:hover .la-letter-f__thin1, .la-letter-f.la-on .la-letter-f__thin1 { animation: la-letter-f-thin1 .91s both; }
.la-letter-f:hover .la-letter-f__fx-ink1, .la-letter-f.la-on .la-letter-f__fx-ink1 { animation: la-letter-f-ink1 .91s both; }
.la-letter-f:hover .la-letter-f__thin2, .la-letter-f.la-on .la-letter-f__thin2 { animation: la-letter-f-thin2 .91s both; }
.la-letter-f:hover .la-letter-f__fx-ink2, .la-letter-f.la-on .la-letter-f__fx-ink2 { animation: la-letter-f-ink2 .91s both; }
@keyframes la-letter-f-thin1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .73 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-f-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -.57; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: -.57; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.72% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .57 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46.62%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-f-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .45 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-f-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  46.62% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-f .la-letter-f__thin1, .la-letter-f .la-letter-f__fx-ink1, .la-letter-f .la-letter-f__thin2, .la-letter-f .la-letter-f__fx-ink2 { animation: none !important; } }
`

export function LetterFIcon({ size = 24, animate, className, ...props }: LetterFIconProps) {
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
      className={`la-letter-f${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-f__thin1" pathLength={1} d="M6 20V5a1 1 0 0 1 1-1h11" />
      <path className="la-letter-f__thin2" pathLength={1} d="M6 12h8" />
      <path className="la-letter-f__fx-ink1" pathLength={1} d="M6 20V5a1 1 0 0 1 1-1h11" />
      <path className="la-letter-f__fx-ink2" pathLength={1} d="M6 12h8" />
    </svg>
  )
}

export default LetterFIcon
