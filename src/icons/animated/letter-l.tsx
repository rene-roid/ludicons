import type { SVGProps } from 'react'

export interface LetterLIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down the stem, then round
// the corner and along the foot; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-l .la-letter-l__fx-ink { opacity: 0; }
.la-letter-l:hover .la-letter-l__thin, .la-letter-l.la-on .la-letter-l__thin { animation: la-letter-l-thin .91s both; }
.la-letter-l:hover .la-letter-l__fx-ink, .la-letter-l.la-on .la-letter-l__fx-ink { animation: la-letter-l-ink .91s both; }
@keyframes la-letter-l-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .7 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-l-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  35.78% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .57 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-l .la-letter-l__thin, .la-letter-l .la-letter-l__fx-ink { animation: none !important; } }
`

export function LetterLIcon({ size = 24, animate, className, ...props }: LetterLIconProps) {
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
      className={`la-letter-l${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-l__thin" pathLength={1} d="M6 4v15a1 1 0 0 0 1 1h11" />
      <path className="la-letter-l__fx-ink" pathLength={1} d="M6 4v15a1 1 0 0 0 1 1h11" />
    </svg>
  )
}

export default LetterLIcon
