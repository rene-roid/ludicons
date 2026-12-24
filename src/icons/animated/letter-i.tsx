import type { SVGProps } from 'react'

export interface LetterIIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, straight down in one
// stroke; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-i .la-letter-i__fx-ink { opacity: 0; }
.la-letter-i:hover .la-letter-i__thin, .la-letter-i.la-on .la-letter-i__thin { animation: la-letter-i-thin .73s both; }
.la-letter-i:hover .la-letter-i__fx-ink, .la-letter-i.la-on .la-letter-i__fx-ink { animation: la-letter-i-ink .73s both; }
@keyframes la-letter-i-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20.55% { stroke-dasharray: .55 2; stroke-dashoffset: -.5; animation-timing-function: steps(1, end); }
  54.79%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-i-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  5.48% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  54.79%, 72.6% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.63% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-i .la-letter-i__thin, .la-letter-i .la-letter-i__fx-ink { animation: none !important; } }
`

export function LetterIIcon({ size = 24, animate, className, ...props }: LetterIIconProps) {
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
      className={`la-letter-i${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-i__thin" pathLength={1} d="M12 20V4" />
      <path className="la-letter-i__fx-ink" pathLength={1} d="M12 20V4" />
    </svg>
  )
}

export default LetterIIcon
