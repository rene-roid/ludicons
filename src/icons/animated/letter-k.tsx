import type { SVGProps } from 'react'

export interface LetterKIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The letter is written over in bold, stroke by stroke in the order a hand would write it, stands there bold for a
// beat, and slims back down to its normal weight. The thin line stays whole underneath all the time.
const css = `
.la-letter-k .la-letter-k__fx-ink1, .la-letter-k .la-letter-k__fx-ink2, .la-letter-k .la-letter-k__fx-ink3 { opacity: 0; }
.la-letter-k:hover .la-letter-k__fx-ink1, .la-letter-k.la-on .la-letter-k__fx-ink1 { animation: la-letter-k-write1 0.94s both, la-letter-k-weight1 0.94s both; }
.la-letter-k:hover .la-letter-k__fx-ink2, .la-letter-k.la-on .la-letter-k__fx-ink2 { animation: la-letter-k-write2 0.94s both, la-letter-k-weight2 0.94s both; }
.la-letter-k:hover .la-letter-k__fx-ink3, .la-letter-k.la-on .la-letter-k__fx-ink3 { animation: la-letter-k-write3 0.94s both, la-letter-k-weight3 0.94s both; }
@keyframes la-letter-k-write1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  23.4%, 95.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.76%, 100% { opacity: 0; }
}
@keyframes la-letter-k-weight1 {
  0%, 4.26% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.83%, 65.96% { stroke-width: 4.2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { stroke-width: 1.7; }
}
@keyframes la-letter-k-write2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.34% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  37.23%, 95.74% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.76%, 100% { opacity: 0; }
}
@keyframes la-letter-k-weight2 {
  0%, 22.34% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.91%, 65.96% { stroke-width: 4.2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { stroke-width: 1.7; }
}
@keyframes la-letter-k-write3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.17% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  48.94%, 95.74% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.76%, 100% { opacity: 0; }
}
@keyframes la-letter-k-weight3 {
  0%, 36.17% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.74%, 65.96% { stroke-width: 4.2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { stroke-width: 1.7; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-k .la-letter-k__fx-ink1, .la-letter-k .la-letter-k__fx-ink2, .la-letter-k .la-letter-k__fx-ink3 { animation: none !important; } }
`

export function LetterKIcon({ size = 24, animate, className, ...props }: LetterKIconProps) {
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
      className={`la-letter-k${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M17 4 6 15" />
      <path d="M6 20V4" />
      <path d="m9 12 8 8" />
      <path className="la-letter-k__fx-ink1" pathLength={1} d="M6 20V4" />
      <path className="la-letter-k__fx-ink2" pathLength={1} d="M17 4 6 15" />
      <path className="la-letter-k__fx-ink3" pathLength={1} d="m9 12 8 8" />
    </svg>
  )
}

export default LetterKIcon
