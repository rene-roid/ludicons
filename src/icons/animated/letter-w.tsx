import type { SVGProps } from 'react'

export interface LetterWIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down, up, down, up, each
// stroke landing before the next; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-w .la-letter-w__fx-ink { opacity: 0; }
.la-letter-w:hover .la-letter-w__thin, .la-letter-w.la-on .la-letter-w__thin { animation: la-letter-w-thin .91s both; }
.la-letter-w:hover .la-letter-w__fx-ink, .la-letter-w.la-on .la-letter-w__fx-ink { animation: la-letter-w-ink .91s both; }
@keyframes la-letter-w-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .65 2; stroke-dashoffset: -.4; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-w-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .05 2; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20.82% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .365 2; stroke-dashoffset: -.685; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34.07% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .55 2; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  47.31% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .735 2; stroke-dashoffset: -.315; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-w .la-letter-w__thin, .la-letter-w .la-letter-w__fx-ink { animation: none !important; } }
`

export function LetterWIcon({ size = 24, animate, className, ...props }: LetterWIconProps) {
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
      className={`la-letter-w${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-w__thin" pathLength={1} d="m21 4-4.794 15.821a.25.25 0 0 1-.471.021l-3.503-8.685a.25.25 0 0 0-.464 0l-3.503 8.685a.25.25 0 0 1-.47-.021L3 4" />
      <path className="la-letter-w__fx-ink" pathLength={1} d="m21 4-4.794 15.821a.25.25 0 0 1-.471.021l-3.503-8.685a.25.25 0 0 0-.464 0l-3.503 8.685a.25.25 0 0 1-.47-.021L3 4" />
    </svg>
  )
}

export default LetterWIcon
