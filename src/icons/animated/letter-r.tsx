import type { SVGProps } from 'react'

export interface LetterRIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the leg reels in while the pen is already on its way, down the stem, round the bowl,
// and out along the leg; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-r .la-letter-r__fx-ink1, .la-letter-r .la-letter-r__fx-ink2 { opacity: 0; }
.la-letter-r:hover .la-letter-r__fx-ink1, .la-letter-r.la-on .la-letter-r__fx-ink1 { animation: la-letter-r-ink1 .91s both; }
.la-letter-r:hover .la-letter-r__thin2, .la-letter-r.la-on .la-letter-r__thin2 { animation: la-letter-r-thin2 .91s both; }
.la-letter-r:hover .la-letter-r__fx-ink2, .la-letter-r.la-on .la-letter-r__fx-ink2 { animation: la-letter-r-ink2 .91s both; }
@keyframes la-letter-r-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -.64; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: -.64; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  23.19% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .41 2; stroke-dashoffset: -.64; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  47.37%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-r-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .45 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-r-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  47.37% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-r .la-letter-r__fx-ink1, .la-letter-r .la-letter-r__thin2, .la-letter-r .la-letter-r__fx-ink2 { animation: none !important; } }
`

export function LetterRIcon({ size = 24, animate, className, ...props }: LetterRIconProps) {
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
      className={`la-letter-r${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      <path className="la-letter-r__thin2" pathLength={1} d="m10 12 8 8" />
      <path className="la-letter-r__fx-ink1" pathLength={1} d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      <path className="la-letter-r__fx-ink2" pathLength={1} d="m10 12 8 8" />
    </svg>
  )
}

export default LetterRIcon
