import type { SVGProps } from 'react'

export interface LetterQIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, round the ring from the
// top, then out through it for the tail; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-q .la-letter-q__fx-ink1, .la-letter-q .la-letter-q__fx-ink2 { opacity: 0; }
.la-letter-q:hover .la-letter-q__thin1, .la-letter-q.la-on .la-letter-q__thin1 { animation: la-letter-q-thin1 .91s both; }
.la-letter-q:hover .la-letter-q__fx-ink1, .la-letter-q.la-on .la-letter-q__fx-ink1 { animation: la-letter-q-ink1 .91s both; }
.la-letter-q:hover .la-letter-q__thin2, .la-letter-q.la-on .la-letter-q__thin2 { animation: la-letter-q-thin2 .91s both; }
.la-letter-q:hover .la-letter-q__fx-ink2, .la-letter-q.la-on .la-letter-q__fx-ink2 { animation: la-letter-q-ink2 .91s both; }
@keyframes la-letter-q-thin1 {
  0% { stroke-dasharray: 1 0; stroke-dashoffset: .25; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .66 .34; stroke-dashoffset: -.09; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-q-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: 0 1; stroke-dashoffset: -.75; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: 0 1; stroke-dashoffset: -.75; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  45.75%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1 0; stroke-dashoffset: .25; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1 0; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1 0; stroke-dashoffset: .25; }
}
@keyframes la-letter-q-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .6 2; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-q-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  45.75% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-q .la-letter-q__thin1, .la-letter-q .la-letter-q__fx-ink1, .la-letter-q .la-letter-q__thin2, .la-letter-q .la-letter-q__fx-ink2 { animation: none !important; } }
`

export function LetterQIcon({ size = 24, animate, className, ...props }: LetterQIconProps) {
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
      className={`la-letter-q${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-letter-q__thin1" pathLength={1} cx="12" cy="12" r="8" />
      <path className="la-letter-q__thin2" pathLength={1} d="m20 20-5-5" />
      <circle className="la-letter-q__fx-ink1" pathLength={1} cx="12" cy="12" r="8" />
      <path className="la-letter-q__fx-ink2" pathLength={1} d="m20 20-5-5" />
    </svg>
  )
}

export default LetterQIcon
