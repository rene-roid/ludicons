import { type SVGProps } from 'react'

export interface DollarSignIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: the bar is pulled out and the S runs off, and right behind it is written again in one
// bold sweep, and the bar strikes down through it; the ink settles to its normal weight.
const css = `
.la-dollar-sign:hover .la-dollar-sign__sign, .la-dollar-sign.la-on .la-dollar-sign__sign { animation: la-dollar-sign-weight 0.9s both; }
.la-dollar-sign:hover .la-dollar-sign__bar, .la-dollar-sign.la-on .la-dollar-sign__bar { animation: la-dollar-sign-bar 0.9s both; }
.la-dollar-sign:hover .la-dollar-sign__s, .la-dollar-sign.la-on .la-dollar-sign__s { animation: la-dollar-sign-s 0.9s both; }
@keyframes la-dollar-sign-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 77.78% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-dollar-sign-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  55.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  68.89%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-dollar-sign-s {
  0%, 5.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  57.78% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  58.33%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-dollar-sign .la-dollar-sign__sign, .la-dollar-sign .la-dollar-sign__bar, .la-dollar-sign .la-dollar-sign__s { animation: none !important; } }
`

export function DollarSignIcon({ size = 24, animate, className, ...props }: DollarSignIconProps) {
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
      className={`la-dollar-sign${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-dollar-sign__sign">
        <path className="la-dollar-sign__bar" pathLength={1} d="M12 3v18" />
        <path className="la-dollar-sign__s" pathLength={1} d="M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6" />
      </g>
    </svg>
  )
}

export default DollarSignIcon
