import { useId } from 'react'
import type { SVGProps } from 'react'

export interface DecimalsArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One decimal more: the second zero slips back inside the first as the arrow winds up to the left, then the arrow shoots right
// and pulls the zero out into its place, tugging the whole number along before it eases back.
const css = `
.la-decimals-arrow-right:hover .la-decimals-arrow-right__number, .la-decimals-arrow-right.la-on .la-decimals-arrow-right__number { animation: la-decimals-arrow-right-number 1s both; }
.la-decimals-arrow-right:hover .la-decimals-arrow-right__zero, .la-decimals-arrow-right.la-on .la-decimals-arrow-right__zero { animation: la-decimals-arrow-right-zero 1s both; }
.la-decimals-arrow-right:hover .la-decimals-arrow-right__arrow, .la-decimals-arrow-right.la-on .la-decimals-arrow-right__arrow { animation: la-decimals-arrow-right-arrow 1s both; }
@keyframes la-decimals-arrow-right-number {
  0%, 54% { transform: none; animation-timing-function: ease-out; }
  61%, 68% { transform: translateX(1.5px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-decimals-arrow-right-zero {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  30%, 42% { transform: translateX(-9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .5, 1); }
  58%, 100% { transform: none; opacity: 1; }
}
@keyframes la-decimals-arrow-right-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  30%, 42% { transform: translateX(-8px); animation-timing-function: cubic-bezier(.6, 0, .5, 1); }
  58%, 68% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-decimals-arrow-right .la-decimals-arrow-right__number, .la-decimals-arrow-right .la-decimals-arrow-right__zero, .la-decimals-arrow-right .la-decimals-arrow-right__arrow { animation: none !important; } }
`

export function DecimalsArrowRightIcon({ size = 24, animate, className, ...props }: DecimalsArrowRightIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-decimals-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-decimals-arrow-right-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect x="6" y="3" width="5" height="8" rx="2.5" fill="black" stroke="black" />
        </mask>
      </defs>
      <g className="la-decimals-arrow-right__arrow">
        <path d="M10 18h10" />
        <path d="m17 21 3-3-3-3" />
      </g>
      <g className="la-decimals-arrow-right__number">
        <path d="M3 11h.01" />
        <rect x="6" y="3" width="5" height="8" rx="2.5" />
        <g mask={`url(#la-decimals-arrow-right-${id})`}>
          <rect className="la-decimals-arrow-right__zero" x="15" y="3" width="5" height="8" rx="2.5" />
        </g>
      </g>
    </svg>
  )
}

export default DecimalsArrowRightIcon
