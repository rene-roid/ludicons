import { type SVGProps } from 'react'

export interface EuroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written out: the bars are drawn in, the curve runs round again in one sweep, and the two bars strike across it, one
// after the other, while the sign stands bold for a beat.
const css = `
.la-euro:hover .la-euro__sign, .la-euro.la-on .la-euro__sign { animation: la-euro-sign 0.95s both; }
.la-euro:hover .la-euro__curve, .la-euro.la-on .la-euro__curve { animation: la-euro-curve 0.95s both; }
.la-euro:hover .la-euro__top, .la-euro.la-on .la-euro__top { animation: la-euro-top 0.95s both; }
.la-euro:hover .la-euro__low, .la-euro.la-on .la-euro__low { animation: la-euro-low 0.95s both; }
@keyframes la-euro-sign {
  0%, 18.95% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.79%, 63.16% { stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-width: 2px; }
}
@keyframes la-euro-curve {
  0%, 4.21% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  52.63% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  53.16%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-euro-top {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12.63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  45.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.16%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-euro-low {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12.63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  54.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.58%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-euro .la-euro__sign, .la-euro .la-euro__curve, .la-euro .la-euro__top, .la-euro .la-euro__low { animation: none !important; } }
`

export function EuroIcon({ size = 24, animate, className, ...props }: EuroIconProps) {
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
      className={`la-euro${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-euro__sign">
        <path className="la-euro__top" pathLength={1} d="M4 10h12" />
        <path className="la-euro__low" pathLength={1} d="M4 14h9" />
        <path className="la-euro__curve" pathLength={1} d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2" />
      </g>
    </svg>
  )
}

export default EuroIcon
