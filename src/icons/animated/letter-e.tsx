import type { SVGProps } from 'react'

export interface LetterEIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem, then out
// along the three arms, top, middle, bottom; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-e .la-letter-e__fx-ink1, .la-letter-e .la-letter-e__fx-ink2 { opacity: 0; }
.la-letter-e:hover .la-letter-e__thin1, .la-letter-e.la-on .la-letter-e__thin1 { animation: la-letter-e-thin1 .91s both; }
.la-letter-e:hover .la-letter-e__fx-ink1, .la-letter-e.la-on .la-letter-e__fx-ink1 { animation: la-letter-e-ink1 .91s both; }
.la-letter-e:hover .la-letter-e__thin2, .la-letter-e.la-on .la-letter-e__thin2 { animation: la-letter-e-thin2 .91s both; }
.la-letter-e:hover .la-letter-e__fx-ink2, .la-letter-e.la-on .la-letter-e__fx-ink2 { animation: la-letter-e-ink2 .91s both; }
@keyframes la-letter-e-thin1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .66 2; stroke-dashoffset: -.17; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-e-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -.28; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: -.28; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  21.85% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .44 2; stroke-dashoffset: -.28; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36.36%, 49.23% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .72 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-e-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .45 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-e-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.36% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  49.23%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-e .la-letter-e__thin1, .la-letter-e .la-letter-e__fx-ink1, .la-letter-e .la-letter-e__thin2, .la-letter-e .la-letter-e__fx-ink2 { animation: none !important; } }
`

export function LetterEIcon({ size = 24, animate, className, ...props }: LetterEIconProps) {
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
      className={`la-letter-e${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-e__thin1" pathLength={1} d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11" />
      <path className="la-letter-e__thin2" pathLength={1} d="M6 12h8" />
      <path className="la-letter-e__fx-ink1" pathLength={1} d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11" />
      <path className="la-letter-e__fx-ink2" pathLength={1} d="M6 12h8" />
    </svg>
  )
}

export default LetterEIcon
