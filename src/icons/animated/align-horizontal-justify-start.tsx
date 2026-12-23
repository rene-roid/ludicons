import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with
// both inside, and pushes them back out to their places.
const css = `
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__big, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__big { animation: la-align-horizontal-justify-start-big 1.1s both; }
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__small, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__small { animation: la-align-horizontal-justify-start-small 1.1s both; }
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__line, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__line { animation: la-align-horizontal-justify-start-line 1.1s both; }
@keyframes la-align-horizontal-justify-start-big {
  0% { x: 6px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  4% { x: 6px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  7.6% { x: 5.84px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  11.2% { x: 5.32px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  14.8% { x: 4.4px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  18.4% { x: 3.08px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  20.73% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  22% { x: 2px; y: 5px; width: 5.33px; height: 14px; animation-timing-function: linear; }
  25.6% { x: 2px; y: 5px; width: 3.16px; height: 14px; animation-timing-function: linear; }
  29.2% { x: 2px; y: 5px; width: 0.54px; height: 14px; animation-timing-function: linear; }
  29.88% { x: 2px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: linear; }
  59.36% { x: 2px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: linear; }
  60% { x: 2px; y: 5px; width: 0.53px; height: 14px; animation-timing-function: linear; }
  63.33% { x: 2px; y: 5px; width: 3.03px; height: 14px; animation-timing-function: linear; }
  66.67% { x: 2px; y: 5px; width: 5.07px; height: 14px; animation-timing-function: linear; }
  68.46% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  70% { x: 2.7px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  73.33% { x: 3.95px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  76.67% { x: 4.85px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  80% { x: 5.46px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  83.33% { x: 5.81px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  86.67% { x: 5.97px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  90% { x: 6px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  100% { x: 6px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-justify-start-small {
  0% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  4% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  7.6% { x: 15.84px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  11.2% { x: 15.32px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  14.8% { x: 14.4px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  18.4% { x: 13.08px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  22% { x: 11.33px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  25.6% { x: 9.16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  29.2% { x: 6.54px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  32.8% { x: 3.48px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  34.38% { x: 2px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  36.4% { x: 2px; y: 7px; width: 3.97px; height: 10px; animation-timing-function: linear; }
  40% { x: 2px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: linear; }
  50% { x: 2px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: linear; }
  53.33% { x: 2px; y: 7px; width: 4.05px; height: 10px; animation-timing-function: linear; }
  55.13% { x: 2px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  56.67% { x: 3.55px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  60% { x: 6.53px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  63.33% { x: 9.03px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  66.67% { x: 11.07px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  70% { x: 12.7px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  73.33% { x: 13.95px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  76.67% { x: 14.85px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  80% { x: 15.46px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  83.33% { x: 15.81px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  86.67% { x: 15.97px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  90% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  100% { x: 16px; y: 7px; width: 6px; height: 10px; }
}
@keyframes la-align-horizontal-justify-start-line {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 49% { stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-start .la-align-horizontal-justify-start__big, .la-align-horizontal-justify-start .la-align-horizontal-justify-start__small, .la-align-horizontal-justify-start .la-align-horizontal-justify-start__line { animation: none !important; } }
`

export function AlignHorizontalJustifyStartIcon({ size = 24, animate, className, ...props }: AlignHorizontalJustifyStartIconProps) {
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
      className={`la-align-horizontal-justify-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-justify-start__big" width="6" height="14" x="6" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-start__small" width="6" height="10" x="16" y="7" rx="2" />
      <path className="la-align-horizontal-justify-start__line" d="M2 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyStartIcon
