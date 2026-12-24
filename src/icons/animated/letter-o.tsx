import type { SVGProps } from 'react'

export interface LetterOIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, round the ring from the
// top, one full lap; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-o .la-letter-o__fx-ink { opacity: 0; }
.la-letter-o:hover .la-letter-o__thin, .la-letter-o.la-on .la-letter-o__thin { animation: la-letter-o-thin .91s both; }
.la-letter-o:hover .la-letter-o__fx-ink, .la-letter-o.la-on .la-letter-o__fx-ink { animation: la-letter-o-ink .91s both; }
@keyframes la-letter-o-thin {
  0% { stroke-dasharray: 1 0; stroke-dashoffset: .25; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .55 .45; stroke-dashoffset: -.2; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-o-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: 0 1; stroke-dashoffset: -.75; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: 0 1; stroke-dashoffset: -.75; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1 0; stroke-dashoffset: .25; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1 0; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1 0; stroke-dashoffset: .25; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-o .la-letter-o__thin, .la-letter-o .la-letter-o__fx-ink { animation: none !important; } }
`

export function LetterOIcon({ size = 24, animate, className, ...props }: LetterOIconProps) {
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
      className={`la-letter-o${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-letter-o__thin" pathLength={1} cx="12" cy="12" r="8" />
      <circle className="la-letter-o__fx-ink" pathLength={1} cx="12" cy="12" r="8" />
    </svg>
  )
}

export default LetterOIcon
