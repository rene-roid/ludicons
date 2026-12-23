import type { SVGProps } from 'react'

export interface AlignVerticalJustifyCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything is packed around the line in the middle: it swallows both boxes, one from each side, swells for a
// moment with them inside, and pushes them back out to their places.
const css = `
.la-align-vertical-justify-center:hover .la-align-vertical-justify-center__big, .la-align-vertical-justify-center.la-on .la-align-vertical-justify-center__big { animation: la-align-vertical-justify-center-big 1.1s both; }
.la-align-vertical-justify-center:hover .la-align-vertical-justify-center__small, .la-align-vertical-justify-center.la-on .la-align-vertical-justify-center__small { animation: la-align-vertical-justify-center-small 1.1s both; }
.la-align-vertical-justify-center:hover .la-align-vertical-justify-center__line, .la-align-vertical-justify-center.la-on .la-align-vertical-justify-center__line { animation: la-align-vertical-justify-center-line 1.1s both; }
@keyframes la-align-vertical-justify-center-big {
  0% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  4% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  7.6% { x: 5px; y: 15.92px; width: 14px; height: 6px; animation-timing-function: linear; }
  11.2% { x: 5px; y: 15.66px; width: 14px; height: 6px; animation-timing-function: linear; }
  14.8% { x: 5px; y: 15.2px; width: 14px; height: 6px; animation-timing-function: linear; }
  18.4% { x: 5px; y: 14.54px; width: 14px; height: 6px; animation-timing-function: linear; }
  22% { x: 5px; y: 13.67px; width: 14px; height: 6px; animation-timing-function: linear; }
  25.6% { x: 5px; y: 12.58px; width: 14px; height: 6px; animation-timing-function: linear; }
  27.27% { x: 5px; y: 12px; width: 14px; height: 6px; animation-timing-function: linear; }
  29.2% { x: 5px; y: 12px; width: 14px; height: 5.27px; animation-timing-function: linear; }
  32.8% { x: 5px; y: 12px; width: 14px; height: 3.74px; animation-timing-function: linear; }
  36.4% { x: 5px; y: 12px; width: 14px; height: 1.98px; animation-timing-function: linear; }
  40% { x: 5px; y: 12px; width: 14px; height: 0.01px; animation-timing-function: linear; }
  50% { x: 5px; y: 12px; width: 14px; height: 0.01px; animation-timing-function: linear; }
  53.33% { x: 5px; y: 12px; width: 14px; height: 2.02px; animation-timing-function: linear; }
  56.67% { x: 5px; y: 12px; width: 14px; height: 3.78px; animation-timing-function: linear; }
  60% { x: 5px; y: 12px; width: 14px; height: 5.27px; animation-timing-function: linear; }
  61.88% { x: 5px; y: 12px; width: 14px; height: 6px; animation-timing-function: linear; }
  63.33% { x: 5px; y: 12.52px; width: 14px; height: 6px; animation-timing-function: linear; }
  66.67% { x: 5px; y: 13.54px; width: 14px; height: 6px; animation-timing-function: linear; }
  70% { x: 5px; y: 14.35px; width: 14px; height: 6px; animation-timing-function: linear; }
  73.33% { x: 5px; y: 14.97px; width: 14px; height: 6px; animation-timing-function: linear; }
  76.67% { x: 5px; y: 15.43px; width: 14px; height: 6px; animation-timing-function: linear; }
  80% { x: 5px; y: 15.73px; width: 14px; height: 6px; animation-timing-function: linear; }
  83.33% { x: 5px; y: 15.91px; width: 14px; height: 6px; animation-timing-function: linear; }
  86.67% { x: 5px; y: 15.98px; width: 14px; height: 6px; animation-timing-function: linear; }
  90% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: linear; }
  100% { x: 5px; y: 16px; width: 14px; height: 6px; }
}
@keyframes la-align-vertical-justify-center-small {
  0% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  4% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  7.6% { x: 7px; y: 2.08px; width: 10px; height: 6px; animation-timing-function: linear; }
  11.2% { x: 7px; y: 2.34px; width: 10px; height: 6px; animation-timing-function: linear; }
  14.8% { x: 7px; y: 2.8px; width: 10px; height: 6px; animation-timing-function: linear; }
  18.4% { x: 7px; y: 3.46px; width: 10px; height: 6px; animation-timing-function: linear; }
  22% { x: 7px; y: 4.33px; width: 10px; height: 6px; animation-timing-function: linear; }
  25.6% { x: 7px; y: 5.42px; width: 10px; height: 6px; animation-timing-function: linear; }
  27.27% { x: 7px; y: 6px; width: 10px; height: 6px; animation-timing-function: linear; }
  29.2% { x: 7px; y: 6.73px; width: 10px; height: 5.27px; animation-timing-function: linear; }
  32.8% { x: 7px; y: 8.26px; width: 10px; height: 3.74px; animation-timing-function: linear; }
  36.4% { x: 7px; y: 10.02px; width: 10px; height: 1.98px; animation-timing-function: linear; }
  40% { x: 7px; y: 11.99px; width: 10px; height: 0.01px; animation-timing-function: linear; }
  50% { x: 7px; y: 11.99px; width: 10px; height: 0.01px; animation-timing-function: linear; }
  53.33% { x: 7px; y: 9.98px; width: 10px; height: 2.02px; animation-timing-function: linear; }
  56.67% { x: 7px; y: 8.22px; width: 10px; height: 3.78px; animation-timing-function: linear; }
  60% { x: 7px; y: 6.73px; width: 10px; height: 5.27px; animation-timing-function: linear; }
  61.88% { x: 7px; y: 6px; width: 10px; height: 6px; animation-timing-function: linear; }
  63.33% { x: 7px; y: 5.48px; width: 10px; height: 6px; animation-timing-function: linear; }
  66.67% { x: 7px; y: 4.46px; width: 10px; height: 6px; animation-timing-function: linear; }
  70% { x: 7px; y: 3.65px; width: 10px; height: 6px; animation-timing-function: linear; }
  73.33% { x: 7px; y: 3.03px; width: 10px; height: 6px; animation-timing-function: linear; }
  76.67% { x: 7px; y: 2.57px; width: 10px; height: 6px; animation-timing-function: linear; }
  80% { x: 7px; y: 2.27px; width: 10px; height: 6px; animation-timing-function: linear; }
  83.33% { x: 7px; y: 2.09px; width: 10px; height: 6px; animation-timing-function: linear; }
  86.67% { x: 7px; y: 2.02px; width: 10px; height: 6px; animation-timing-function: linear; }
  90% { x: 7px; y: 2px; width: 10px; height: 6px; animation-timing-function: linear; }
  100% { x: 7px; y: 2px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-justify-center-line {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 49% { stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-justify-center .la-align-vertical-justify-center__big, .la-align-vertical-justify-center .la-align-vertical-justify-center__small, .la-align-vertical-justify-center .la-align-vertical-justify-center__line { animation: none !important; } }
`

export function AlignVerticalJustifyCenterIcon({ size = 24, animate, className, ...props }: AlignVerticalJustifyCenterIconProps) {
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
      className={`la-align-vertical-justify-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-justify-center__big" width="14" height="6" x="5" y="16" rx="2" />
      <rect className="la-align-vertical-justify-center__small" width="10" height="6" x="7" y="2" rx="2" />
      <path className="la-align-vertical-justify-center__line" d="M2 12h20" />
    </svg>
  )
}

export default AlignVerticalJustifyCenterIcon
