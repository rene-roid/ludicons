import type { SVGProps } from 'react'

export interface LetterVIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written afresh in bold: the far end reels in while the pen is already on its way, down to the point and up
// again; it holds, bold, and slims back to normal weight.
const css = `
.la-letter-v .la-letter-v__fx-ink { opacity: 0; }
.la-letter-v:hover .la-letter-v__thin, .la-letter-v.la-on .la-letter-v__thin { animation: la-letter-v-thin .91s both; }
.la-letter-v:hover .la-letter-v__fx-ink, .la-letter-v.la-on .la-letter-v__fx-ink { animation: la-letter-v-ink .91s both; }
@keyframes la-letter-v-thin {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.48% { stroke-dasharray: .74 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.74%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-letter-v-ink {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.4% { opacity: 1; stroke-width: 2.4; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34.07% { opacity: 1; stroke-width: 4.4; stroke-dasharray: .5 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  63.74%, 78.02% { opacity: 1; stroke-width: 4.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  98.9% { opacity: 1; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-width: 1.4; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-v .la-letter-v__thin, .la-letter-v .la-letter-v__fx-ink { animation: none !important; } }
`

export function LetterVIcon({ size = 24, animate, className, ...props }: LetterVIconProps) {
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
      className={`la-letter-v${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-v__thin" pathLength={1} d="m6 4 5.765 15.835a.25.25 0 0 0 .47 0L18 4" />
      <path className="la-letter-v__fx-ink" pathLength={1} d="m6 4 5.765 15.835a.25.25 0 0 0 .47 0L18 4" />
    </svg>
  )
}

export default LetterVIcon
