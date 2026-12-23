import { useId } from 'react'
import type { SVGProps } from 'react'

export interface DecimalsArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One decimal fewer: a second zero is drawn out of the first as the arrow winds back, then the arrow shoots left and slams it
// back in. The number takes the knock and everything eases back to rest.
const css = `
.la-decimals-arrow-left .la-decimals-arrow-left__fx-zero { opacity: 0; }
.la-decimals-arrow-left:hover .la-decimals-arrow-left__number, .la-decimals-arrow-left.la-on .la-decimals-arrow-left__number { animation: la-decimals-arrow-left-number 1s both; }
.la-decimals-arrow-left:hover .la-decimals-arrow-left__fx-zero, .la-decimals-arrow-left.la-on .la-decimals-arrow-left__fx-zero { animation: la-decimals-arrow-left-zero 1s both; }
.la-decimals-arrow-left:hover .la-decimals-arrow-left__arrow, .la-decimals-arrow-left.la-on .la-decimals-arrow-left__arrow { animation: la-decimals-arrow-left-arrow 1s both; }
@keyframes la-decimals-arrow-left-number {
  0%, 52% { transform: none; animation-timing-function: ease-out; }
  58%, 66% { transform: translateX(-1.5px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-decimals-arrow-left-zero {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, start); }
  .1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 42% { opacity: 1; transform: translateX(9px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  54% { opacity: 1; transform: none; animation-timing-function: steps(1, start); }
  54.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-decimals-arrow-left-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 42% { transform: translateX(2px); animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  56%, 68% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-decimals-arrow-left .la-decimals-arrow-left__number, .la-decimals-arrow-left .la-decimals-arrow-left__fx-zero, .la-decimals-arrow-left .la-decimals-arrow-left__arrow { animation: none !important; } }
`

export function DecimalsArrowLeftIcon({ size = 24, animate, className, ...props }: DecimalsArrowLeftIconProps) {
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
      className={`la-decimals-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-decimals-arrow-left-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect x="6" y="3" width="5" height="8" rx="2.5" fill="black" stroke="black" />
        </mask>
      </defs>
      <g className="la-decimals-arrow-left__arrow">
        <path d="m13 21-3-3 3-3" />
        <path d="M20 18H10" />
      </g>
      <g className="la-decimals-arrow-left__number">
        <path d="M3 11h.01" />
        <rect x="6" y="3" width="5" height="8" rx="2.5" />
        <g mask={`url(#la-decimals-arrow-left-${id})`}>
          <rect className="la-decimals-arrow-left__fx-zero" x="6" y="3" width="5" height="8" rx="2.5" />
        </g>
      </g>
    </svg>
  )
}

export default DecimalsArrowLeftIcon
