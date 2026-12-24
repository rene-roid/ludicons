import type { SVGProps } from 'react'

export interface SwissFrancIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: its two bars are pulled out and the F runs off, and right behind itself is written again in
// one bold sweep, in from the right and down the stem; then the bars strike across it one after the other, and the
// ink settles to its normal weight.
const css = `
.la-swiss-franc:hover .la-swiss-franc__sign, .la-swiss-franc.la-on .la-swiss-franc__sign { animation: la-swiss-franc-sign 0.95s both; }
.la-swiss-franc:hover .la-swiss-franc__stem, .la-swiss-franc.la-on .la-swiss-franc__stem { animation: la-swiss-franc-stem 0.95s both; }
.la-swiss-franc:hover .la-swiss-franc__bar1, .la-swiss-franc.la-on .la-swiss-franc__bar1 { animation: la-swiss-franc-bar1 0.95s both; }
.la-swiss-franc:hover .la-swiss-franc__bar2, .la-swiss-franc.la-on .la-swiss-franc__bar2 { animation: la-swiss-franc-bar2 0.95s both; }
@keyframes la-swiss-franc-sign {
  0%, 23.16% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.74%, 71.58% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { stroke-width: 2px; }
}
@keyframes la-swiss-franc-stem {
  0%, 4.21% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  50.53% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 1.55; animation-timing-function: steps(1, end); }
  51.05%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-swiss-franc-bar1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15.79% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  15.89% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  45.26% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  58.95%, 100% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-swiss-franc-bar2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15.79% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  15.89% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  55.79% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  69.47%, 100% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-swiss-franc .la-swiss-franc__sign, .la-swiss-franc .la-swiss-franc__stem, .la-swiss-franc .la-swiss-franc__bar1, .la-swiss-franc .la-swiss-franc__bar2 { animation: none !important; } }
`

export function SwissFrancIcon({ size = 24, animate, className, ...props }: SwissFrancIconProps) {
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
      className={`la-swiss-franc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-swiss-franc__sign">
        <path className="la-swiss-franc__bar1" pathLength={1} d="M10 10h7" />
        <path className="la-swiss-franc__stem" pathLength={1} d="M10 20V5a1 1 0 0 1 1-1h7" />
        <path className="la-swiss-franc__bar2" pathLength={1} d="M6 16h9" />
      </g>
    </svg>
  )
}

export default SwissFrancIcon
