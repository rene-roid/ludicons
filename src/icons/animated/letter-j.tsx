import type { SVGProps } from 'react'

export interface LetterJIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem and round the
// hook; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-j .la-letter-j__fx-ink { opacity: 0; }
.la-letter-j:hover .la-letter-j__thin, .la-letter-j.la-on .la-letter-j__thin { animation: la-letter-j-thin .83s both; }
.la-letter-j:hover .la-letter-j__fx-ink, .la-letter-j.la-on .la-letter-j__fx-ink { animation: la-letter-j-ink .83s both; }
@keyframes la-letter-j-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  18.07% { stroke-dasharray: .58 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  60.24%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-j-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.82% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  60.24%, 75.9% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.8% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-j .la-letter-j__thin, .la-letter-j .la-letter-j__fx-ink { animation: none !important; } }
`

export function LetterJIcon({ size = 24, animate, className, ...props }: LetterJIconProps) {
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
      className={`la-letter-j${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-j__thin" pathLength={1} d="M17 4v11a5 5 0 0 1-10 0" />
      <path className="la-letter-j__fx-ink" pathLength={1} d="M17 4v11a5 5 0 0 1-10 0" />
    </svg>
  )
}

export default LetterJIcon
