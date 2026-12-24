import { type SVGProps } from 'react'

export interface TurkishLiraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written again: the two bars are pulled out and the hook runs off and is written afresh right behind,
// down the stem and round, in one bold sweep; then the bars strike across it one after the other and the ink settles
// to its normal weight.
const css = `
.la-turkish-lira:hover .la-turkish-lira__sign, .la-turkish-lira.la-on .la-turkish-lira__sign { animation: la-turkish-lira-sign 0.95s both; }
.la-turkish-lira:hover .la-turkish-lira__stem, .la-turkish-lira.la-on .la-turkish-lira__stem { animation: la-turkish-lira-stem 0.95s both; }
.la-turkish-lira:hover .la-turkish-lira__bar-1, .la-turkish-lira.la-on .la-turkish-lira__bar-1 { animation: la-turkish-lira-bar-1 0.95s both; }
.la-turkish-lira:hover .la-turkish-lira__bar-2, .la-turkish-lira.la-on .la-turkish-lira__bar-2 { animation: la-turkish-lira-bar-2 0.95s both; }
@keyframes la-turkish-lira-sign {
  0%, 23.16% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.74%, 71.58% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { stroke-width: 2px; }
}
@keyframes la-turkish-lira-stem {
  0%, 4.21% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  50.53% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  51.05%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-turkish-lira-bar-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15.79% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  15.89% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  45.26% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  58.95%, 100% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-turkish-lira-bar-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15.79% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  15.89% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  55.79% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  69.47%, 100% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-turkish-lira .la-turkish-lira__sign, .la-turkish-lira .la-turkish-lira__stem, .la-turkish-lira .la-turkish-lira__bar-1, .la-turkish-lira .la-turkish-lira__bar-2 { animation: none !important; } }
`

export function TurkishLiraIcon({ size = 24, animate, className, ...props }: TurkishLiraIconProps) {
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
      className={`la-turkish-lira${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-turkish-lira__sign">
        <path className="la-turkish-lira__bar-1" pathLength={1} d="M14 5 6 9" />
        <path className="la-turkish-lira__bar-2" pathLength={1} d="m14 10-8 4" />
        <path className="la-turkish-lira__stem" pathLength={1} d="M18 12a8 8 0 0 1-7.003 7.937c-.547.07-.997-.385-.997-.937V4" />
      </g>
    </svg>
  )
}

export default TurkishLiraIcon
