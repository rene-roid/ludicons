import { type SVGProps } from 'react'

export interface CircleEuroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck like a coin: the bar is pulled out and the curve runs off and is written again right behind itself in
// one bold sweep, the bar strikes across it, and the rim of the coin takes the blow and stands out thick with
// it before both settle.
const css = `
.la-circle-euro:hover .la-circle-euro__sign, .la-circle-euro.la-on .la-circle-euro__sign { animation: la-circle-euro-weight 0.95s both; }
.la-circle-euro:hover .la-circle-euro__rim, .la-circle-euro.la-on .la-circle-euro__rim { animation: la-circle-euro-rim 0.95s both; }
.la-circle-euro:hover .la-circle-euro__curve, .la-circle-euro.la-on .la-circle-euro__curve { animation: la-circle-euro-curve 0.95s both; }
.la-circle-euro:hover .la-circle-euro__bar, .la-circle-euro.la-on .la-circle-euro__bar { animation: la-circle-euro-bar 0.95s both; }
@keyframes la-circle-euro-weight {
  0%, 21.05% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.32%, 77.89% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; }
}
@keyframes la-circle-euro-rim {
  0%, 63.16% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.47%, 77.89% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; }
}
@keyframes la-circle-euro-curve {
  0%, 4.21% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  52.63% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  53.16%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-circle-euro-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.63% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.74% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  51.58% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  64.21%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-euro .la-circle-euro__sign, .la-circle-euro .la-circle-euro__rim, .la-circle-euro .la-circle-euro__curve, .la-circle-euro .la-circle-euro__bar { animation: none !important; } }
`

export function CircleEuroIcon({ size = 24, animate, className, ...props }: CircleEuroIconProps) {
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
      className={`la-circle-euro${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-euro__sign">
        <path className="la-circle-euro__curve" pathLength={1} d="M15 9.4a4 4 0 1 0 0 5.2" />
        <path className="la-circle-euro__bar" pathLength={1} d="M7 12h5" />
      </g>
      <circle className="la-circle-euro__rim" cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleEuroIcon
