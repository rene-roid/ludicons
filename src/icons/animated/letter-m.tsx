import type { SVGProps } from 'react'

export interface LetterMIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, up, down, up, down, each
// stroke landing before the next; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-m .la-letter-m__fx-ink { opacity: 0; }
.la-letter-m:hover .la-letter-m__thin, .la-letter-m.la-on .la-letter-m__thin { animation: la-letter-m-thin .91s both; }
.la-letter-m:hover .la-letter-m__fx-ink, .la-letter-m.la-on .la-letter-m__fx-ink { animation: la-letter-m-ink .91s both; }
@keyframes la-letter-m-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-m-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  19.85% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .275 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34.07% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .5 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  48.29% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .725 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-m .la-letter-m__thin, .la-letter-m .la-letter-m__fx-ink { animation: none !important; } }
`

export function LetterMIcon({ size = 24, animate, className, ...props }: LetterMIconProps) {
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
      className={`la-letter-m${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-m__thin" pathLength={1} d="M4 20V4.253a.25.25 0 0 1 .454-.144l6.727 9.467a1 1 0 0 0 1.63 0l6.735-9.468a.25.25 0 0 1 .454.145V20" />
      <path className="la-letter-m__fx-ink" pathLength={1} d="M4 20V4.253a.25.25 0 0 1 .454-.144l6.727 9.467a1 1 0 0 0 1.63 0l6.735-9.468a.25.25 0 0 1 .454.145V20" />
    </svg>
  )
}

export default LetterMIcon
