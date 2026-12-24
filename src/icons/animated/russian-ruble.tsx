import { type SVGProps } from 'react'

export interface RussianRubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: the short bar is pulled out and the letter runs off, and right behind itself is written
// again in one bold sweep, up the stem, round the bowl and across, and the short bar strikes across the stem.
const css = `
.la-russian-ruble:hover .la-russian-ruble__sign, .la-russian-ruble.la-on .la-russian-ruble__sign { animation: la-russian-ruble-weight 0.9s both; }
.la-russian-ruble:hover .la-russian-ruble__letter, .la-russian-ruble.la-on .la-russian-ruble__letter { animation: la-russian-ruble-letter 0.9s both; }
.la-russian-ruble:hover .la-russian-ruble__bar, .la-russian-ruble.la-on .la-russian-ruble__bar { animation: la-russian-ruble-bar 0.9s both; }
@keyframes la-russian-ruble-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 81.11% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-russian-ruble-letter {
  0%, 5.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  57.78% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  58.33%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-russian-ruble-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  55.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  68.89%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-russian-ruble .la-russian-ruble__sign, .la-russian-ruble .la-russian-ruble__letter, .la-russian-ruble .la-russian-ruble__bar { animation: none !important; } }
`

export function RussianRubleIcon({ size = 24, animate, className, ...props }: RussianRubleIconProps) {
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
      className={`la-russian-ruble${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-russian-ruble__sign">
        <path className="la-russian-ruble__bar" pathLength={1} d="M4 16h6" />
        <path className="la-russian-ruble__letter" pathLength={1} d="M7 20V5a1 1 0 0 1 1-1h6a4 4 0 0 1 0 8H4" />
      </g>
    </svg>
  )
}

export default RussianRubleIcon
