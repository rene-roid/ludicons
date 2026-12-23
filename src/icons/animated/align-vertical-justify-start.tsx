import type { SVGProps } from 'react'

export interface AlignVerticalJustifyStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with
// both inside, and pushes them back out to their places.
const css = `
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__big, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__big { animation: la-align-vertical-justify-start-big 1.1s both; }
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__small, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__small { animation: la-align-vertical-justify-start-small 1.1s both; }
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__line, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__line { animation: la-align-vertical-justify-start-line 1.1s both; }
@keyframes la-align-vertical-justify-start-big {
  0% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  4% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  7.6% { x: 5px; y: 15.84px; width: 14px; height: 6px; animation-timing-function: linear; }
  11.2% { x: 5px; y: 15.32px; width: 14px; height: 6px; animation-timing-function: linear; }
  14.8% { x: 5px; y: 14.4px; width: 14px; height: 6px; animation-timing-function: linear; }
  18.4% { x: 5px; y: 13.08px; width: 14px; height: 6px; animation-timing-function: linear; }
  22% { x: 5px; y: 11.33px; width: 14px; height: 6px; animation-timing-function: linear; }
  25.6% { x: 5px; y: 9.16px; width: 14px; height: 6px; animation-timing-function: linear; }
  29.2% { x: 5px; y: 6.54px; width: 14px; height: 6px; animation-timing-function: linear; }
  32.8% { x: 5px; y: 3.48px; width: 14px; height: 6px; animation-timing-function: linear; }
  34.38% { x: 5px; y: 2px; width: 14px; height: 6px; animation-timing-function: linear; }
  36.4% { x: 5px; y: 2px; width: 14px; height: 3.97px; animation-timing-function: linear; }
  40% { x: 5px; y: 2px; width: 14px; height: 0.01px; animation-timing-function: linear; }
  50% { x: 5px; y: 2px; width: 14px; height: 0.01px; animation-timing-function: linear; }
  53.33% { x: 5px; y: 2px; width: 14px; height: 4.05px; animation-timing-function: linear; }
  55.13% { x: 5px; y: 2px; width: 14px; height: 6px; animation-timing-function: linear; }
  56.67% { x: 5px; y: 3.55px; width: 14px; height: 6px; animation-timing-function: linear; }
  60% { x: 5px; y: 6.53px; width: 14px; height: 6px; animation-timing-function: linear; }
  63.33% { x: 5px; y: 9.03px; width: 14px; height: 6px; animation-timing-function: linear; }
  66.67% { x: 5px; y: 11.07px; width: 14px; height: 6px; animation-timing-function: linear; }
  70% { x: 5px; y: 12.7px; width: 14px; height: 6px; animation-timing-function: linear; }
  73.33% { x: 5px; y: 13.95px; width: 14px; height: 6px; animation-timing-function: linear; }
  76.67% { x: 5px; y: 14.85px; width: 14px; height: 6px; animation-timing-function: linear; }
  80% { x: 5px; y: 15.46px; width: 14px; height: 6px; animation-timing-function: linear; }
  83.33% { x: 5px; y: 15.81px; width: 14px; height: 6px; animation-timing-function: linear; }
  86.67% { x: 5px; y: 15.97px; width: 14px; height: 6px; animation-timing-function: linear; }
  90% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  100% { x: 5px; y: 16px; width: 14px; height: 6px; }
}
@keyframes la-align-vertical-justify-start-small {
  0% { x: 7px; y: 6px; width: 10px; height: 6px; animation-timing-function: linear; }
  4% { x: 7px; y: 6px; width: 10px; height: 6px; animation-timing-function: linear; }
  7.6% { x: 7px; y: 5.84px; width: 10px; height: 6px; animation-timing-function: linear; }
  11.2% { x: 7px; y: 5.32px; width: 10px; height: 6px; animation-timing-function: linear; }
  14.8% { x: 7px; y: 4.4px; width: 10px; height: 6px; animation-timing-function: linear; }
  18.4% { x: 7px; y: 3.08px; width: 10px; height: 6px; animation-timing-function: linear; }
  20.73% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  22% { x: 7px; y: 2px; width: 10px; height: 5.33px; animation-timing-function: linear; }
  25.6% { x: 7px; y: 2px; width: 10px; height: 3.16px; animation-timing-function: linear; }
  29.2% { x: 7px; y: 2px; width: 10px; height: 0.54px; animation-timing-function: linear; }
  29.88% { x: 7px; y: 2px; width: 10px; height: 0.01px; animation-timing-function: linear; }
  59.36% { x: 7px; y: 2px; width: 10px; height: 0.01px; animation-timing-function: linear; }
  60% { x: 7px; y: 2px; width: 10px; height: 0.53px; animation-timing-function: linear; }
  63.33% { x: 7px; y: 2px; width: 10px; height: 3.03px; animation-timing-function: linear; }
  66.67% { x: 7px; y: 2px; width: 10px; height: 5.07px; animation-timing-function: linear; }
  68.46% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  70% { x: 7px; y: 2.7px; width: 10px; height: 6px; animation-timing-function: linear; }
  73.33% { x: 7px; y: 3.95px; width: 10px; height: 6px; animation-timing-function: linear; }
  76.67% { x: 7px; y: 4.85px; width: 10px; height: 6px; animation-timing-function: linear; }
  80% { x: 7px; y: 5.46px; width: 10px; height: 6px; animation-timing-function: linear; }
  83.33% { x: 7px; y: 5.81px; width: 10px; height: 6px; animation-timing-function: linear; }
  86.67% { x: 7px; y: 5.97px; width: 10px; height: 6px; animation-timing-function: linear; }
  90% { x: 7px; y: 6px; width: 10px; height: 6px; animation-timing-function: linear; }
  100% { x: 7px; y: 6px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-justify-start-line {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 49% { stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-justify-start .la-align-vertical-justify-start__big, .la-align-vertical-justify-start .la-align-vertical-justify-start__small, .la-align-vertical-justify-start .la-align-vertical-justify-start__line { animation: none !important; } }
`

export function AlignVerticalJustifyStartIcon({ size = 24, animate, className, ...props }: AlignVerticalJustifyStartIconProps) {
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
      className={`la-align-vertical-justify-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-justify-start__big" width="14" height="6" x="5" y="16" rx="2" />
      <rect className="la-align-vertical-justify-start__small" width="10" height="6" x="7" y="6" rx="2" />
      <path className="la-align-vertical-justify-start__line" d="M2 2h20" />
    </svg>
  )
}

export default AlignVerticalJustifyStartIcon
