import type { SVGProps } from 'react'

export interface AlignVerticalJustifyEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with
// both inside, and pushes them back out to their places.
const css = `
.la-align-vertical-justify-end:hover .la-align-vertical-justify-end__big, .la-align-vertical-justify-end.la-on .la-align-vertical-justify-end__big { animation: la-align-vertical-justify-end-big 1.1s both; }
.la-align-vertical-justify-end:hover .la-align-vertical-justify-end__small, .la-align-vertical-justify-end.la-on .la-align-vertical-justify-end__small { animation: la-align-vertical-justify-end-small 1.1s both; }
.la-align-vertical-justify-end:hover .la-align-vertical-justify-end__line, .la-align-vertical-justify-end.la-on .la-align-vertical-justify-end__line { animation: la-align-vertical-justify-end-line 1.1s both; }
@keyframes la-align-vertical-justify-end-big {
  0% { x: 5px; y: 12px; width: 14px; height: 6px; animation-timing-function: linear; }
  4% { x: 5px; y: 12px; width: 14px; height: 6px; animation-timing-function: linear; }
  7.6% { x: 5px; y: 12.16px; width: 14px; height: 6px; animation-timing-function: linear; }
  11.2% { x: 5px; y: 12.68px; width: 14px; height: 6px; animation-timing-function: linear; }
  14.8% { x: 5px; y: 13.6px; width: 14px; height: 6px; animation-timing-function: linear; }
  18.4% { x: 5px; y: 14.92px; width: 14px; height: 6px; animation-timing-function: linear; }
  20.73% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  22% { x: 5px; y: 16.67px; width: 14px; height: 5.33px; animation-timing-function: linear; }
  25.6% { x: 5px; y: 18.84px; width: 14px; height: 3.16px; animation-timing-function: linear; }
  29.2% { x: 5px; y: 21.46px; width: 14px; height: 0.54px; animation-timing-function: linear; }
  29.88% { x: 5px; y: 21.99px; width: 14px; height: 0.01px; animation-timing-function: linear; }
  59.36% { x: 5px; y: 21.99px; width: 14px; height: 0.01px; animation-timing-function: linear; }
  60% { x: 5px; y: 21.47px; width: 14px; height: 0.53px; animation-timing-function: linear; }
  63.33% { x: 5px; y: 18.97px; width: 14px; height: 3.03px; animation-timing-function: linear; }
  66.67% { x: 5px; y: 16.93px; width: 14px; height: 5.07px; animation-timing-function: linear; }
  68.46% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  70% { x: 5px; y: 15.3px; width: 14px; height: 6px; animation-timing-function: linear; }
  73.33% { x: 5px; y: 14.05px; width: 14px; height: 6px; animation-timing-function: linear; }
  76.67% { x: 5px; y: 13.15px; width: 14px; height: 6px; animation-timing-function: linear; }
  80% { x: 5px; y: 12.54px; width: 14px; height: 6px; animation-timing-function: linear; }
  83.33% { x: 5px; y: 12.19px; width: 14px; height: 6px; animation-timing-function: linear; }
  86.67% { x: 5px; y: 12.03px; width: 14px; height: 6px; animation-timing-function: linear; }
  90% { x: 5px; y: 12px; width: 14px; height: 6px; animation-timing-function: linear; }
  100% { x: 5px; y: 12px; width: 14px; height: 6px; }
}
@keyframes la-align-vertical-justify-end-small {
  0% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  4% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  7.6% { x: 7px; y: 2.16px; width: 10px; height: 6px; animation-timing-function: linear; }
  11.2% { x: 7px; y: 2.68px; width: 10px; height: 6px; animation-timing-function: linear; }
  14.8% { x: 7px; y: 3.6px; width: 10px; height: 6px; animation-timing-function: linear; }
  18.4% { x: 7px; y: 4.92px; width: 10px; height: 6px; animation-timing-function: linear; }
  22% { x: 7px; y: 6.67px; width: 10px; height: 6px; animation-timing-function: linear; }
  25.6% { x: 7px; y: 8.84px; width: 10px; height: 6px; animation-timing-function: linear; }
  29.2% { x: 7px; y: 11.46px; width: 10px; height: 6px; animation-timing-function: linear; }
  32.8% { x: 7px; y: 14.52px; width: 10px; height: 6px; animation-timing-function: linear; }
  34.38% { x: 7px; y: 16px; width: 10px; height: 6px; animation-timing-function: linear; }
  36.4% { x: 7px; y: 18.03px; width: 10px; height: 3.97px; animation-timing-function: linear; }
  40% { x: 7px; y: 21.99px; width: 10px; height: 0.01px; animation-timing-function: linear; }
  50% { x: 7px; y: 21.99px; width: 10px; height: 0.01px; animation-timing-function: linear; }
  53.33% { x: 7px; y: 17.95px; width: 10px; height: 4.05px; animation-timing-function: linear; }
  55.13% { x: 7px; y: 16px; width: 10px; height: 6px; animation-timing-function: linear; }
  56.67% { x: 7px; y: 14.45px; width: 10px; height: 6px; animation-timing-function: linear; }
  60% { x: 7px; y: 11.47px; width: 10px; height: 6px; animation-timing-function: linear; }
  63.33% { x: 7px; y: 8.97px; width: 10px; height: 6px; animation-timing-function: linear; }
  66.67% { x: 7px; y: 6.93px; width: 10px; height: 6px; animation-timing-function: linear; }
  70% { x: 7px; y: 5.3px; width: 10px; height: 6px; animation-timing-function: linear; }
  73.33% { x: 7px; y: 4.05px; width: 10px; height: 6px; animation-timing-function: linear; }
  76.67% { x: 7px; y: 3.15px; width: 10px; height: 6px; animation-timing-function: linear; }
  80% { x: 7px; y: 2.54px; width: 10px; height: 6px; animation-timing-function: linear; }
  83.33% { x: 7px; y: 2.19px; width: 10px; height: 6px; animation-timing-function: linear; }
  86.67% { x: 7px; y: 2.03px; width: 10px; height: 6px; animation-timing-function: linear; }
  90% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  100% { x: 7px; y: 2px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-justify-end-line {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 49% { stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-justify-end .la-align-vertical-justify-end__big, .la-align-vertical-justify-end .la-align-vertical-justify-end__small, .la-align-vertical-justify-end .la-align-vertical-justify-end__line { animation: none !important; } }
`

export function AlignVerticalJustifyEndIcon({ size = 24, animate, className, ...props }: AlignVerticalJustifyEndIconProps) {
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
      className={`la-align-vertical-justify-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-justify-end__big" width="14" height="6" x="5" y="12" rx="2" />
      <rect className="la-align-vertical-justify-end__small" width="10" height="6" x="7" y="2" rx="2" />
      <path className="la-align-vertical-justify-end__line" d="M2 22h20" />
    </svg>
  )
}

export default AlignVerticalJustifyEndIcon
