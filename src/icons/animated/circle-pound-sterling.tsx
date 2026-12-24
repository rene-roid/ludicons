import { type SVGProps } from 'react'

export interface CirclePoundSterlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck like a coin: the bars are pulled out and the hook runs off and is written again right behind itself in
// one bold sweep, the base and then the bar strike across it, and the rim of the coin takes the blow and stands
// out thick with it before both settle.
const css = `
.la-circle-pound-sterling:hover .la-circle-pound-sterling__sign, .la-circle-pound-sterling.la-on .la-circle-pound-sterling__sign { animation: la-circle-pound-sterling-weight 0.95s both; }
.la-circle-pound-sterling:hover .la-circle-pound-sterling__rim, .la-circle-pound-sterling.la-on .la-circle-pound-sterling__rim { animation: la-circle-pound-sterling-rim 0.95s both; }
.la-circle-pound-sterling:hover .la-circle-pound-sterling__hook, .la-circle-pound-sterling.la-on .la-circle-pound-sterling__hook { animation: la-circle-pound-sterling-hook 0.95s both; }
.la-circle-pound-sterling:hover .la-circle-pound-sterling__base, .la-circle-pound-sterling.la-on .la-circle-pound-sterling__base { animation: la-circle-pound-sterling-base 0.95s both; }
.la-circle-pound-sterling:hover .la-circle-pound-sterling__bar, .la-circle-pound-sterling.la-on .la-circle-pound-sterling__bar { animation: la-circle-pound-sterling-bar 0.95s both; }
@keyframes la-circle-pound-sterling-weight {
  0%, 21.05% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.32%, 77.89% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; }
}
@keyframes la-circle-pound-sterling-rim {
  0%, 63.16% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.47%, 77.89% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; }
}
@keyframes la-circle-pound-sterling-hook {
  0%, 4.21% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  47.37% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  47.89%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-circle-pound-sterling-base {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.63% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.74% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  43.16% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  53.68%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-circle-pound-sterling-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.63% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.74% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  53.68% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  64.21%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-pound-sterling .la-circle-pound-sterling__sign, .la-circle-pound-sterling .la-circle-pound-sterling__rim, .la-circle-pound-sterling .la-circle-pound-sterling__hook, .la-circle-pound-sterling .la-circle-pound-sterling__base, .la-circle-pound-sterling .la-circle-pound-sterling__bar { animation: none !important; } }
`

export function CirclePoundSterlingIcon({ size = 24, animate, className, ...props }: CirclePoundSterlingIconProps) {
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
      className={`la-circle-pound-sterling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle-pound-sterling__rim" cx="12" cy="12" r="10" />
      <g className="la-circle-pound-sterling__sign">
        <path className="la-circle-pound-sterling__hook" pathLength={1} d="M10 16V9.5a1 1 0 0 1 5 0" />
        <path className="la-circle-pound-sterling__bar" pathLength={1} d="M8 12h4" />
        <path className="la-circle-pound-sterling__base" pathLength={1} d="M8 16h7" />
      </g>
    </svg>
  )
}

export default CirclePoundSterlingIcon
