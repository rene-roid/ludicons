import { type SVGProps } from 'react'

export interface CircleDollarSignIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck like a coin: the bar is pulled out and the S runs off and is written again right behind itself in one
// bold sweep, the bar strikes down through it, and the rim of the coin takes the blow and stands out thick with
// it before both settle.
const css = `
.la-circle-dollar-sign:hover .la-circle-dollar-sign__sign, .la-circle-dollar-sign.la-on .la-circle-dollar-sign__sign { animation: la-circle-dollar-sign-weight 0.95s both; }
.la-circle-dollar-sign:hover .la-circle-dollar-sign__rim, .la-circle-dollar-sign.la-on .la-circle-dollar-sign__rim { animation: la-circle-dollar-sign-rim 0.95s both; }
.la-circle-dollar-sign:hover .la-circle-dollar-sign__s, .la-circle-dollar-sign.la-on .la-circle-dollar-sign__s { animation: la-circle-dollar-sign-s 0.95s both; }
.la-circle-dollar-sign:hover .la-circle-dollar-sign__bar, .la-circle-dollar-sign.la-on .la-circle-dollar-sign__bar { animation: la-circle-dollar-sign-bar 0.95s both; }
@keyframes la-circle-dollar-sign-weight {
  0%, 21.05% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.32%, 77.89% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; }
}
@keyframes la-circle-dollar-sign-rim {
  0%, 63.16% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.47%, 77.89% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; }
}
@keyframes la-circle-dollar-sign-s {
  0%, 4.21% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  52.63% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  53.16%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-circle-dollar-sign-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.63% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.74% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; opacity: 0; animation-timing-function: steps(1, end); }
  51.58% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  64.21%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dollar-sign .la-circle-dollar-sign__sign, .la-circle-dollar-sign .la-circle-dollar-sign__rim, .la-circle-dollar-sign .la-circle-dollar-sign__s, .la-circle-dollar-sign .la-circle-dollar-sign__bar { animation: none !important; } }
`

export function CircleDollarSignIcon({ size = 24, animate, className, ...props }: CircleDollarSignIconProps) {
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
      className={`la-circle-dollar-sign${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle-dollar-sign__rim" cx="12" cy="12" r="10" />
      <g className="la-circle-dollar-sign__sign">
        <path className="la-circle-dollar-sign__s" pathLength={1} d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
        <path className="la-circle-dollar-sign__bar" pathLength={1} d="M12 18V6" />
      </g>
    </svg>
  )
}

export default CircleDollarSignIcon
