import { type SVGProps } from 'react'

export interface NepaliRupeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: its tail is pulled out and the bowl runs off, and right behind it is written again in
// one bold sweep, down into the leg; the tail sweeps round and the bar strikes across the top, and the ink
// settles to its normal weight.
const css = `
.la-nepali-rupee:hover .la-nepali-rupee__sign, .la-nepali-rupee.la-on .la-nepali-rupee__sign { animation: la-nepali-rupee-weight 0.9s both; }
.la-nepali-rupee:hover .la-nepali-rupee__bowl, .la-nepali-rupee.la-on .la-nepali-rupee__bowl { animation: la-nepali-rupee-bowl 0.9s both; }
.la-nepali-rupee:hover .la-nepali-rupee__tail, .la-nepali-rupee.la-on .la-nepali-rupee__tail { animation: la-nepali-rupee-tail 0.9s both; }
.la-nepali-rupee:hover .la-nepali-rupee__bar, .la-nepali-rupee.la-on .la-nepali-rupee__bar { animation: la-nepali-rupee-bar 0.9s both; }
@keyframes la-nepali-rupee-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 78.89% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-nepali-rupee-bowl {
  0%, 5.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  54.44% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 1.55; animation-timing-function: steps(1, end); }
  55%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-nepali-rupee-tail {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  43.33% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  57.78%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-nepali-rupee-bar {
  0%, 41.11% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  71.11% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  71.67%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nepali-rupee .la-nepali-rupee__sign, .la-nepali-rupee .la-nepali-rupee__bowl, .la-nepali-rupee .la-nepali-rupee__tail, .la-nepali-rupee .la-nepali-rupee__bar { animation: none !important; } }
`

export function NepaliRupeeIcon({ size = 24, animate, className, ...props }: NepaliRupeeIconProps) {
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
      className={`la-nepali-rupee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-nepali-rupee__sign">
        <path className="la-nepali-rupee__bowl" pathLength={1} d="m14 20-8-8h4c5.333 0 5.333-8 0-8" />
        <path className="la-nepali-rupee__tail" pathLength={1} d="M14 8c4.078 0 5.038 4.678 2.88 6.88" />
        <path className="la-nepali-rupee__bar" pathLength={1} d="M6 4h12" />
      </g>
    </svg>
  )
}

export default NepaliRupeeIcon
