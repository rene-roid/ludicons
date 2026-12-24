import type { SVGProps } from 'react'

export interface LetterVIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The letter is written over in bold, in one sweep in the order a hand would write it, stands there bold for a
// beat, and slims back down to its normal weight. The thin line stays whole underneath all the time.
const css = `
.la-letter-v .la-letter-v__fx-ink { opacity: 0; }
.la-letter-v:hover .la-letter-v__fx-ink, .la-letter-v.la-on .la-letter-v__fx-ink { animation: la-letter-v-write 0.94s both, la-letter-v-weight 0.94s both; }
@keyframes la-letter-v-write {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.26% { opacity: 1; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  45.74%, 95.74% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.76%, 100% { opacity: 0; }
}
@keyframes la-letter-v-weight {
  0%, 4.26% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.83%, 65.96% { stroke-width: 4.2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { stroke-width: 1.7; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-v .la-letter-v__fx-ink { animation: none !important; } }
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
      <path d="m6 4 5.765 15.835a.25.25 0 0 0 .47 0L18 4" />
      <path className="la-letter-v__fx-ink" pathLength={1} d="m6 4 5.765 15.835a.25.25 0 0 0 .47 0L18 4" />
    </svg>
  )
}

export default LetterVIcon
