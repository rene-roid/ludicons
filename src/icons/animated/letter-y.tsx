import type { SVGProps } from 'react'

export interface LetterYIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down one arm, up the other,
// then down the stem; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-y .la-letter-y__fx-ink1, .la-letter-y .la-letter-y__fx-ink2 { opacity: 0; }
.la-letter-y:hover .la-letter-y__thin1, .la-letter-y.la-on .la-letter-y__thin1 { animation: la-letter-y-thin1 .91s both; }
.la-letter-y:hover .la-letter-y__fx-ink1, .la-letter-y.la-on .la-letter-y__fx-ink1 { animation: la-letter-y-ink1 .91s both; }
.la-letter-y:hover .la-letter-y__thin2, .la-letter-y.la-on .la-letter-y__thin2 { animation: la-letter-y-thin2 .91s both; }
.la-letter-y:hover .la-letter-y__fx-ink2, .la-letter-y.la-on .la-letter-y__fx-ink2 { animation: la-letter-y-ink2 .91s both; }
@keyframes la-letter-y-thin1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .74 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-y-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24.72% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .5 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  45.04%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-y-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-y-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45.04% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-y .la-letter-y__thin1, .la-letter-y .la-letter-y__fx-ink1, .la-letter-y .la-letter-y__thin2, .la-letter-y .la-letter-y__fx-ink2 { animation: none !important; } }
`

export function LetterYIcon({ size = 24, animate, className, ...props }: LetterYIconProps) {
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
      className={`la-letter-y${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-y__thin1" pathLength={1} d="m6 4 6 8 6-8" />
      <path className="la-letter-y__thin2" pathLength={1} d="M12 12v8" />
      <path className="la-letter-y__fx-ink1" pathLength={1} d="m6 4 6 8 6-8" />
      <path className="la-letter-y__fx-ink2" pathLength={1} d="M12 12v8" />
    </svg>
  )
}

export default LetterYIcon
