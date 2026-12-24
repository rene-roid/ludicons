import type { SVGProps } from 'react'

export interface LetterUIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down one side, round the
// bowl and up the other; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-u .la-letter-u__fx-ink { opacity: 0; }
.la-letter-u:hover .la-letter-u__thin, .la-letter-u.la-on .la-letter-u__thin { animation: la-letter-u-thin .91s both; }
.la-letter-u:hover .la-letter-u__fx-ink, .la-letter-u.la-on .la-letter-u__fx-ink { animation: la-letter-u-ink .91s both; }
@keyframes la-letter-u-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .58 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-u-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-u .la-letter-u__thin, .la-letter-u .la-letter-u__fx-ink { animation: none !important; } }
`

export function LetterUIcon({ size = 24, animate, className, ...props }: LetterUIconProps) {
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
      className={`la-letter-u${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-u__thin" pathLength={1} d="M6 4v10a6 6 0 0 0 12 0V4" />
      <path className="la-letter-u__fx-ink" pathLength={1} d="M6 4v10a6 6 0 0 0 12 0V4" />
    </svg>
  )
}

export default LetterUIcon
