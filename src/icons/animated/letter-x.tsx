import type { SVGProps } from 'react'

export interface LetterXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, one stroke down, then the
// other slashed across it; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-x .la-letter-x__fx-ink1, .la-letter-x .la-letter-x__fx-ink2 { opacity: 0; }
.la-letter-x:hover .la-letter-x__fx-ink1, .la-letter-x.la-on .la-letter-x__fx-ink1 { animation: la-letter-x-ink1 .91s both; }
.la-letter-x:hover .la-letter-x__thin2, .la-letter-x.la-on .la-letter-x__thin2 { animation: la-letter-x-thin2 .91s both; }
.la-letter-x:hover .la-letter-x__fx-ink2, .la-letter-x.la-on .la-letter-x__fx-ink2 { animation: la-letter-x-ink2 .91s both; }
@keyframes la-letter-x-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34.07%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-x-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-x-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.07% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-x .la-letter-x__fx-ink1, .la-letter-x .la-letter-x__thin2, .la-letter-x .la-letter-x__fx-ink2 { animation: none !important; } }
`

export function LetterXIcon({ size = 24, animate, className, ...props }: LetterXIconProps) {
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
      className={`la-letter-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m6 4 12 16" />
      <path className="la-letter-x__thin2" pathLength={1} d="M18 4 6 20" />
      <path className="la-letter-x__fx-ink1" pathLength={1} d="m6 4 12 16" />
      <path className="la-letter-x__fx-ink2" pathLength={1} d="M18 4 6 20" />
    </svg>
  )
}

export default LetterXIcon
