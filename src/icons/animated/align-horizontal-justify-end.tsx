import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with
// both inside, and pushes them back out to their places.
const css = `
.la-align-horizontal-justify-end:hover .la-align-horizontal-justify-end__big, .la-align-horizontal-justify-end.la-on .la-align-horizontal-justify-end__big { animation: la-align-horizontal-justify-end-big 1.1s both; }
.la-align-horizontal-justify-end:hover .la-align-horizontal-justify-end__small, .la-align-horizontal-justify-end.la-on .la-align-horizontal-justify-end__small { animation: la-align-horizontal-justify-end-small 1.1s both; }
.la-align-horizontal-justify-end:hover .la-align-horizontal-justify-end__line, .la-align-horizontal-justify-end.la-on .la-align-horizontal-justify-end__line { animation: la-align-horizontal-justify-end-line 1.1s both; }
@keyframes la-align-horizontal-justify-end-big {
  0% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  4% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  7.6% { x: 2.16px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  11.2% { x: 2.68px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  14.8% { x: 3.6px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  18.4% { x: 4.92px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  22% { x: 6.67px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  25.6% { x: 8.84px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  29.2% { x: 11.46px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  32.8% { x: 14.52px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  34.38% { x: 16px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  36.4% { x: 18.03px; y: 5px; width: 3.97px; height: 14px; animation-timing-function: linear; }
  40% { x: 21.99px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: linear; }
  50% { x: 21.99px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: linear; }
  53.33% { x: 17.95px; y: 5px; width: 4.05px; height: 14px; animation-timing-function: linear; }
  55.13% { x: 16px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  56.67% { x: 14.45px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  60% { x: 11.47px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  63.33% { x: 8.97px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  66.67% { x: 6.93px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  70% { x: 5.3px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  73.33% { x: 4.05px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  76.67% { x: 3.15px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  80% { x: 2.54px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  83.33% { x: 2.19px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  86.67% { x: 2.03px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  90% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  100% { x: 2px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-justify-end-small {
  0% { x: 12px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  4% { x: 12px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  7.6% { x: 12.16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  11.2% { x: 12.68px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  14.8% { x: 13.6px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  18.4% { x: 14.92px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  20.73% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  22% { x: 16.67px; y: 7px; width: 5.33px; height: 10px; animation-timing-function: linear; }
  25.6% { x: 18.84px; y: 7px; width: 3.16px; height: 10px; animation-timing-function: linear; }
  29.2% { x: 21.46px; y: 7px; width: 0.54px; height: 10px; animation-timing-function: linear; }
  29.88% { x: 21.99px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: linear; }
  59.36% { x: 21.99px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: linear; }
  60% { x: 21.47px; y: 7px; width: 0.53px; height: 10px; animation-timing-function: linear; }
  63.33% { x: 18.97px; y: 7px; width: 3.03px; height: 10px; animation-timing-function: linear; }
  66.67% { x: 16.93px; y: 7px; width: 5.07px; height: 10px; animation-timing-function: linear; }
  68.46% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  70% { x: 15.3px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  73.33% { x: 14.05px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  76.67% { x: 13.15px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  80% { x: 12.54px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  83.33% { x: 12.19px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  86.67% { x: 12.03px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  90% { x: 12px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  100% { x: 12px; y: 7px; width: 6px; height: 10px; }
}
@keyframes la-align-horizontal-justify-end-line {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 49% { stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-end .la-align-horizontal-justify-end__big, .la-align-horizontal-justify-end .la-align-horizontal-justify-end__small, .la-align-horizontal-justify-end .la-align-horizontal-justify-end__line { animation: none !important; } }
`

export function AlignHorizontalJustifyEndIcon({ size = 24, animate, className, ...props }: AlignHorizontalJustifyEndIconProps) {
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
      className={`la-align-horizontal-justify-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-justify-end__big" width="6" height="14" x="2" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-end__small" width="6" height="10" x="12" y="7" rx="2" />
      <path className="la-align-horizontal-justify-end__line" d="M22 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyEndIcon
