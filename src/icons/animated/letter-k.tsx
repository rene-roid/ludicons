import type { SVGProps } from 'react'

export interface LetterKIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem, out along
// the arm, out along the leg; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-k .la-letter-k__fx-ink1, .la-letter-k .la-letter-k__fx-ink2, .la-letter-k .la-letter-k__fx-ink3 { opacity: 0; }
.la-letter-k:hover .la-letter-k__fx-ink1, .la-letter-k.la-on .la-letter-k__fx-ink1 { animation: la-letter-k-ink1 .91s both; }
.la-letter-k:hover .la-letter-k__thin2, .la-letter-k.la-on .la-letter-k__thin2 { animation: la-letter-k-thin2 .91s both; }
.la-letter-k:hover .la-letter-k__fx-ink2, .la-letter-k.la-on .la-letter-k__fx-ink2 { animation: la-letter-k-ink2 .91s both; }
.la-letter-k:hover .la-letter-k__thin3, .la-letter-k.la-on .la-letter-k__thin3 { animation: la-letter-k-thin3 .91s both; }
.la-letter-k:hover .la-letter-k__fx-ink3, .la-letter-k.la-on .la-letter-k__fx-ink3 { animation: la-letter-k-ink3 .91s both; }
@keyframes la-letter-k-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25.17%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-k-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .53 2; stroke-dashoffset: -.52; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-k-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  25.17% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  45.7%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-k-thin3 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .45 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-k-ink3 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45.7% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-k .la-letter-k__fx-ink1, .la-letter-k .la-letter-k__thin2, .la-letter-k .la-letter-k__fx-ink2, .la-letter-k .la-letter-k__thin3, .la-letter-k .la-letter-k__fx-ink3 { animation: none !important; } }
`

export function LetterKIcon({ size = 24, animate, className, ...props }: LetterKIconProps) {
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
      className={`la-letter-k${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 20V4" />
      <path className="la-letter-k__thin2" pathLength={1} d="M17 4 6 15" />
      <path className="la-letter-k__thin3" pathLength={1} d="m9 12 8 8" />
      <path className="la-letter-k__fx-ink1" pathLength={1} d="M6 20V4" />
      <path className="la-letter-k__fx-ink2" pathLength={1} d="M17 4 6 15" />
      <path className="la-letter-k__fx-ink3" pathLength={1} d="m9 12 8 8" />
    </svg>
  )
}

export default LetterKIcon
