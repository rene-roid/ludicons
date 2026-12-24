import type { SVGProps } from 'react'

export interface JapaneseYenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: its two bars are pulled out and the Y runs off, and right behind itself is written again in
// one bold sweep, down, up and down the stem; then the bars strike across it one after the other, and the ink
// settles to its normal weight.
const css = `
.la-japanese-yen:hover .la-japanese-yen__sign, .la-japanese-yen.la-on .la-japanese-yen__sign { animation: la-japanese-yen-weight 0.9s both; }
.la-japanese-yen:hover .la-japanese-yen__vee, .la-japanese-yen.la-on .la-japanese-yen__vee { animation: la-japanese-yen-vee 0.9s both; }
.la-japanese-yen:hover .la-japanese-yen__stem, .la-japanese-yen.la-on .la-japanese-yen__stem { animation: la-japanese-yen-stem 0.9s both; }
.la-japanese-yen:hover .la-japanese-yen__bar1, .la-japanese-yen.la-on .la-japanese-yen__bar1 { animation: la-japanese-yen-bar1 0.9s both; }
.la-japanese-yen:hover .la-japanese-yen__bar2, .la-japanese-yen.la-on .la-japanese-yen__bar2 { animation: la-japanese-yen-bar2 0.9s both; }
@keyframes la-japanese-yen-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 77.78% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-japanese-yen-vee {
  0%, 4.44% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  44.44% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  45%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-japanese-yen-stem {
  0%, 22.22% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  53.33% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  53.89%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-japanese-yen-bar1 {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  47.78% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  58.89%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-japanese-yen-bar2 {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.44% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  14.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  57.78% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: .95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-japanese-yen .la-japanese-yen__sign, .la-japanese-yen .la-japanese-yen__vee, .la-japanese-yen .la-japanese-yen__stem, .la-japanese-yen .la-japanese-yen__bar1, .la-japanese-yen .la-japanese-yen__bar2 { animation: none !important; } }
`

export function JapaneseYenIcon({ size = 24, animate, className, ...props }: JapaneseYenIconProps) {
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
      className={`la-japanese-yen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-japanese-yen__sign">
        <path className="la-japanese-yen__stem" pathLength={1} d="M12 12v8" />
        <path className="la-japanese-yen__vee" pathLength={1} d="m6 4 6 8 6-8" />
        <path className="la-japanese-yen__bar1" pathLength={1} d="M8 13h8" />
        <path className="la-japanese-yen__bar2" pathLength={1} d="M8 17h8" />
      </g>
    </svg>
  )
}

export default JapaneseYenIcon
