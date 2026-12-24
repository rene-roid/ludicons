import type { SVGProps } from 'react'

export interface LetterHIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down one post, down the
// other, and across to bridge them; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-h .la-letter-h__fx-ink1, .la-letter-h .la-letter-h__fx-ink2, .la-letter-h .la-letter-h__fx-ink3 { opacity: 0; }
.la-letter-h:hover .la-letter-h__fx-ink1, .la-letter-h.la-on .la-letter-h__fx-ink1 { animation: la-letter-h-ink1 .91s both; }
.la-letter-h:hover .la-letter-h__thin2, .la-letter-h.la-on .la-letter-h__thin2 { animation: la-letter-h-thin2 .91s both; }
.la-letter-h:hover .la-letter-h__fx-ink2, .la-letter-h.la-on .la-letter-h__fx-ink2 { animation: la-letter-h-ink2 .91s both; }
.la-letter-h:hover .la-letter-h__thin3, .la-letter-h.la-on .la-letter-h__thin3 { animation: la-letter-h-thin3 .91s both; }
.la-letter-h:hover .la-letter-h__fx-ink3, .la-letter-h.la-on .la-letter-h__fx-ink3 { animation: la-letter-h-ink3 .91s both; }
@keyframes la-letter-h-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24.94%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-h-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .6 2; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-h-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  24.94% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  45.48%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-h-thin3 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .5 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-h-ink3 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45.48% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-h .la-letter-h__fx-ink1, .la-letter-h .la-letter-h__thin2, .la-letter-h .la-letter-h__fx-ink2, .la-letter-h .la-letter-h__thin3, .la-letter-h .la-letter-h__fx-ink3 { animation: none !important; } }
`

export function LetterHIcon({ size = 24, animate, className, ...props }: LetterHIconProps) {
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
      className={`la-letter-h${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 20V4" />
      <path className="la-letter-h__thin2" pathLength={1} d="M18 20V4" />
      <path className="la-letter-h__thin3" pathLength={1} d="M6 12h12" />
      <path className="la-letter-h__fx-ink1" pathLength={1} d="M6 20V4" />
      <path className="la-letter-h__fx-ink2" pathLength={1} d="M18 20V4" />
      <path className="la-letter-h__fx-ink3" pathLength={1} d="M6 12h12" />
    </svg>
  )
}

export default LetterHIcon
