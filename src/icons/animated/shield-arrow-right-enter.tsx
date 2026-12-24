import type { SVGProps } from 'react'

export interface ShieldArrowRightEnterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Let in and kept safe: the arrow draws back out of the gap in the shield and shoots in to the middle; the gap closes
// behind it, then opens again as the arrow eases back to its place.
const css = `
.la-shield-arrow-right-enter .la-shield-arrow-right-enter__fx-gate { opacity: 0; }
.la-shield-arrow-right-enter:hover .la-shield-arrow-right-enter__arrow, .la-shield-arrow-right-enter.la-on .la-shield-arrow-right-enter__arrow { animation: la-shield-arrow-right-enter-arrow 1.05s both; }
.la-shield-arrow-right-enter:hover .la-shield-arrow-right-enter__fx-gate, .la-shield-arrow-right-enter.la-on .la-shield-arrow-right-enter__fx-gate { animation: la-shield-arrow-right-enter-fx-gate 1.05s both; }
@keyframes la-shield-arrow-right-enter-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.952% { transform: translateX(-3px); animation-timing-function: linear; }
  26.667% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateX(4px); animation-timing-function: linear; }
  76.19% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.143%, 100% { transform: none; }
}
@keyframes la-shield-arrow-right-enter-fx-gate {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  38.095% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.476% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  66.667% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.095% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  78.19%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-arrow-right-enter .la-shield-arrow-right-enter__arrow, .la-shield-arrow-right-enter .la-shield-arrow-right-enter__fx-gate { animation: none !important; } }
`

export function ShieldArrowRightEnterIcon({ size = 24, animate, className, ...props }: ShieldArrowRightEnterIconProps) {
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
      className={`la-shield-arrow-right-enter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 8V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01c-3.231-1.116-6.06-2.868-7.17-5.927" />
      <path className="la-shield-arrow-right-enter__fx-gate" d="M4 8v5c0 1.1.17 2.1.5 3.013" pathLength={1} />
      <g className="la-shield-arrow-right-enter__arrow">
        <path d="M4 12h8" />
        <path d="m9 15 3-3-3-3" />
      </g>
    </svg>
  )
}

export default ShieldArrowRightEnterIcon
