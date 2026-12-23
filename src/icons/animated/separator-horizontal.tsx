import type { SVGProps } from 'react'

export interface SeparatorHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The line withdraws and the two halves close up into one diamond; then the line shoots out from the middle and
// drives them apart, past their places, and they ease back.
const css = `
.la-separator-horizontal:hover .la-separator-horizontal__line, .la-separator-horizontal.la-on .la-separator-horizontal__line { animation: la-separator-horizontal-split 1s both; }
.la-separator-horizontal:hover .la-separator-horizontal__before, .la-separator-horizontal.la-on .la-separator-horizontal__before { animation: la-separator-horizontal-before 1s both; }
.la-separator-horizontal:hover .la-separator-horizontal__after, .la-separator-horizontal.la-on .la-separator-horizontal__after { animation: la-separator-horizontal-after 1s both; }
@keyframes la-separator-horizontal-split {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; stroke-dasharray: .1 2; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-separator-horizontal-before {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 40% { transform: translateY(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 64% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-separator-horizontal-after {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 40% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 64% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-separator-horizontal .la-separator-horizontal__line, .la-separator-horizontal .la-separator-horizontal__before, .la-separator-horizontal .la-separator-horizontal__after { animation: none !important; } }
`

export function SeparatorHorizontalIcon({ size = 24, animate, className, ...props }: SeparatorHorizontalIconProps) {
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
      className={`la-separator-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-separator-horizontal__after" d="m16 16-4 4-4-4" />
      <path className="la-separator-horizontal__line" pathLength={1} d="M3 12h18" />
      <path className="la-separator-horizontal__before" d="m8 8 4-4 4 4" />
    </svg>
  )
}

export default SeparatorHorizontalIcon
