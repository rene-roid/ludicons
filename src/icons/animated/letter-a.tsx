import type { SVGProps } from 'react'

export interface LetterAIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the left leg, down the
// right leg, and across to lock them together; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-a .la-letter-a__fx-ink1, .la-letter-a .la-letter-a__fx-ink2 { opacity: 0; }
.la-letter-a:hover .la-letter-a__thin1, .la-letter-a.la-on .la-letter-a__thin1 { animation: la-letter-a-thin1 .91s both; }
.la-letter-a:hover .la-letter-a__fx-ink1, .la-letter-a.la-on .la-letter-a__fx-ink1 { animation: la-letter-a-ink1 .91s both; }
.la-letter-a:hover .la-letter-a__thin2, .la-letter-a.la-on .la-letter-a__thin2 { animation: la-letter-a-thin2 .91s both; }
.la-letter-a:hover .la-letter-a__fx-ink2, .la-letter-a.la-on .la-letter-a__fx-ink2 { animation: la-letter-a-ink2 .91s both; }
@keyframes la-letter-a-thin1 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .74 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-a-ink1 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -.5; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25.63% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .5 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46.87%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-letter-a-thin2 {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .5 2; stroke-dashoffset: -.55; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-a-ink2 {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  46.87% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-a .la-letter-a__thin1, .la-letter-a .la-letter-a__fx-ink1, .la-letter-a .la-letter-a__thin2, .la-letter-a .la-letter-a__fx-ink2 { animation: none !important; } }
`

export function LetterAIcon({ size = 24, animate, className, ...props }: LetterAIconProps) {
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
      className={`la-letter-a${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-a__thin1" pathLength={1} d="m4 20 7.55-15.712a.5.5 0 0 1 .9 0L20 20" />
      <path className="la-letter-a__thin2" pathLength={1} d="M17.117 14H6.883" />
      <path className="la-letter-a__fx-ink1" pathLength={1} d="m4 20 7.55-15.712a.5.5 0 0 1 .9 0L20 20" />
      <path className="la-letter-a__fx-ink2" pathLength={1} d="M17.117 14H6.883" />
    </svg>
  )
}

export default LetterAIcon
