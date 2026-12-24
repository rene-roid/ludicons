import { type SVGProps } from 'react'

export interface NigerianNairaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: its upper bar is pulled out and the N runs off, and right behind it is written again in
// one bold sweep, up, across and up; the bars strike through it from left to right, one after the other, and
// the ink settles to its normal weight.
const css = `
.la-nigerian-naira:hover .la-nigerian-naira__sign, .la-nigerian-naira.la-on .la-nigerian-naira__sign { animation: la-nigerian-naira-weight 0.9s both; }
.la-nigerian-naira:hover .la-nigerian-naira__n, .la-nigerian-naira.la-on .la-nigerian-naira__n { animation: la-nigerian-naira-n 0.9s both; }
.la-nigerian-naira:hover .la-nigerian-naira__top, .la-nigerian-naira.la-on .la-nigerian-naira__top { animation: la-nigerian-naira-top 0.9s both; }
.la-nigerian-naira:hover .la-nigerian-naira__low, .la-nigerian-naira.la-on .la-nigerian-naira__low { animation: la-nigerian-naira-low 0.9s both; }
@keyframes la-nigerian-naira-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 78.89% { stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-nigerian-naira-n {
  0%, 5.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  55.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  56.11%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-nigerian-naira-top {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  44.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  56.67%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-nigerian-naira-low {
  0%, 41.11% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  72.22% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  72.78%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nigerian-naira .la-nigerian-naira__sign, .la-nigerian-naira .la-nigerian-naira__n, .la-nigerian-naira .la-nigerian-naira__top, .la-nigerian-naira .la-nigerian-naira__low { animation: none !important; } }
`

export function NigerianNairaIcon({ size = 24, animate, className, ...props }: NigerianNairaIconProps) {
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
      className={`la-nigerian-naira${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-nigerian-naira__sign">
        <path className="la-nigerian-naira__top" pathLength={1} d="M4 10h16" />
        <path className="la-nigerian-naira__low" pathLength={1} d="M4 14h16" />
        <path className="la-nigerian-naira__n" pathLength={1} d="M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4" />
      </g>
    </svg>
  )
}

export default NigerianNairaIcon
