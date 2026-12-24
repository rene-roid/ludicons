import { type SVGProps } from 'react'

export interface IndianRupeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: its bars are pulled out and the bowl runs off, and right behind it is written again in
// one bold sweep, down into the leg; the lower bar and then the top one strike across it from left to right,
// and the ink settles to its normal weight.
const css = `
.la-indian-rupee:hover .la-indian-rupee__sign, .la-indian-rupee.la-on .la-indian-rupee__sign { animation: la-indian-rupee-weight 0.9s both; }
.la-indian-rupee:hover .la-indian-rupee__bowl, .la-indian-rupee.la-on .la-indian-rupee__bowl { animation: la-indian-rupee-bowl 0.9s both; }
.la-indian-rupee:hover .la-indian-rupee__low, .la-indian-rupee.la-on .la-indian-rupee__low { animation: la-indian-rupee-low 0.9s both; }
.la-indian-rupee:hover .la-indian-rupee__top, .la-indian-rupee.la-on .la-indian-rupee__top { animation: la-indian-rupee-top 0.9s both; }
@keyframes la-indian-rupee-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 78.89% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-indian-rupee-bowl {
  0%, 5.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  54.44% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 1.55; animation-timing-function: steps(1, end); }
  55%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-indian-rupee-low {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  44.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  56.67%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-indian-rupee-top {
  0%, 41.11% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  71.11% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  71.67%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-indian-rupee .la-indian-rupee__sign, .la-indian-rupee .la-indian-rupee__bowl, .la-indian-rupee .la-indian-rupee__low, .la-indian-rupee .la-indian-rupee__top { animation: none !important; } }
`

export function IndianRupeeIcon({ size = 24, animate, className, ...props }: IndianRupeeIconProps) {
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
      className={`la-indian-rupee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-indian-rupee__sign">
        <path className="la-indian-rupee__bowl" pathLength={1} d="m14 20-8-8h4c5.333 0 5.333-8 0-8" />
        <path className="la-indian-rupee__top" pathLength={1} d="M6 4h12" />
        <path className="la-indian-rupee__low" pathLength={1} d="M6 8h12" />
      </g>
    </svg>
  )
}

export default IndianRupeeIcon
