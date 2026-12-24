import type { SVGProps } from 'react'

export interface LetterPIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The letter is written over in bold, in one sweep in the order a hand would write it, stands there bold for a
// beat, and slims back down to its normal weight. The thin line stays whole underneath all the time.
const css = `
.la-letter-p .la-letter-p__fx-ink { opacity: 0; }
.la-letter-p:hover .la-letter-p__fx-ink, .la-letter-p.la-on .la-letter-p__fx-ink { animation: la-letter-p-write 0.94s both, la-letter-p-weight 0.94s both; }
@keyframes la-letter-p-write {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.999; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  45.74%, 95.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.76%, 100% { opacity: 0; }
}
@keyframes la-letter-p-weight {
  0%, 4.26% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.83%, 65.96% { stroke-width: 4.2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { stroke-width: 1.7; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-p .la-letter-p__fx-ink { animation: none !important; } }
`

export function LetterPIcon({ size = 24, animate, className, ...props }: LetterPIconProps) {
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
      className={`la-letter-p${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      <path className="la-letter-p__fx-ink" pathLength={1} d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
    </svg>
  )
}

export default LetterPIcon
