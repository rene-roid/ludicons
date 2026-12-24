import { type SVGProps } from 'react'

export interface PoundSterlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: the bar is pulled out and the stroke runs off, and right behind itself is written again
// in one bold sweep, along the base, up the stem and round the hook, and the bar strikes across it.
const css = `
.la-pound-sterling:hover .la-pound-sterling__sign, .la-pound-sterling.la-on .la-pound-sterling__sign { animation: la-pound-sterling-weight 0.9s both; }
.la-pound-sterling:hover .la-pound-sterling__pound, .la-pound-sterling.la-on .la-pound-sterling__pound { animation: la-pound-sterling-pound 0.9s both; }
.la-pound-sterling:hover .la-pound-sterling__bar, .la-pound-sterling.la-on .la-pound-sterling__bar { animation: la-pound-sterling-bar 0.9s both; }
@keyframes la-pound-sterling-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 81.11% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-pound-sterling-pound {
  0%, 5.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  57.78% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  58.33%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-pound-sterling-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  55.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  68.89%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-pound-sterling .la-pound-sterling__sign, .la-pound-sterling .la-pound-sterling__pound, .la-pound-sterling .la-pound-sterling__bar { animation: none !important; } }
`

export function PoundSterlingIcon({ size = 24, animate, className, ...props }: PoundSterlingIconProps) {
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
      className={`la-pound-sterling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pound-sterling__sign">
        <path className="la-pound-sterling__pound" pathLength={1} d="M17 18a2 2 0 0 1-2 2H5a3 3 0 0 0 3-3V8a4 4 0 0 1 8 0" />
        <path className="la-pound-sterling__bar" pathLength={1} d="M6 12h7" />
      </g>
    </svg>
  )
}

export default PoundSterlingIcon
