import type { SVGProps } from 'react'

export interface LetterTIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem, then out to
// both ends of the bar; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-t .la-letter-t__fx-ink1, .la-letter-t .la-letter-t__fx-ink2 { opacity: 0; }
.la-letter-t:hover .la-letter-t__fx-ink1, .la-letter-t.la-on .la-letter-t__fx-ink1 { animation: la-letter-t-ink1 .91s both; }
.la-letter-t:hover .la-letter-t__thin2, .la-letter-t.la-on .la-letter-t__thin2 { animation: la-letter-t-thin2 .91s both; }
.la-letter-t:hover .la-letter-t__fx-ink2, .la-letter-t.la-on .la-letter-t__fx-ink2 { animation: la-letter-t-ink2 .91s both; }
@keyframes la-letter-t-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  38.79%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-t-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .44 2; stroke-dashoffset: -.28; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-t-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -.5; animation-timing-function: steps(1, end); }
  38.79% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-t .la-letter-t__fx-ink1, .la-letter-t .la-letter-t__thin2, .la-letter-t .la-letter-t__fx-ink2 { animation: none !important; } }
`

export function LetterTIcon({ size = 24, animate, className, ...props }: LetterTIconProps) {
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
      className={`la-letter-t${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 20V4" />
      <path className="la-letter-t__thin2" pathLength={1} d="M5 4h14" />
      <path className="la-letter-t__fx-ink1" pathLength={1} d="M12 20V4" />
      <path className="la-letter-t__fx-ink2" pathLength={1} d="M5 4h14" />
    </svg>
  )
}

export default LetterTIcon
