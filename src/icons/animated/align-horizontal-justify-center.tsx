import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everything is packed around the line in the middle: it swallows both boxes, one from each side, swells for a
// moment with them inside, and pushes them back out to their places.
const css = `
.la-align-horizontal-justify-center:hover .la-align-horizontal-justify-center__big, .la-align-horizontal-justify-center.la-on .la-align-horizontal-justify-center__big { animation: la-align-horizontal-justify-center-big 1.1s both; }
.la-align-horizontal-justify-center:hover .la-align-horizontal-justify-center__small, .la-align-horizontal-justify-center.la-on .la-align-horizontal-justify-center__small { animation: la-align-horizontal-justify-center-small 1.1s both; }
.la-align-horizontal-justify-center:hover .la-align-horizontal-justify-center__line, .la-align-horizontal-justify-center.la-on .la-align-horizontal-justify-center__line { animation: la-align-horizontal-justify-center-line 1.1s both; }
@keyframes la-align-horizontal-justify-center-big {
  0% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  4% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  7.6% { x: 2.08px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  11.2% { x: 2.34px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  14.8% { x: 2.8px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  18.4% { x: 3.46px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  22% { x: 4.33px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  25.6% { x: 5.42px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  27.27% { x: 6px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  29.2% { x: 6.73px; y: 5px; width: 5.27px; height: 14px; animation-timing-function: linear; }
  32.8% { x: 8.26px; y: 5px; width: 3.74px; height: 14px; animation-timing-function: linear; }
  36.4% { x: 10.02px; y: 5px; width: 1.98px; height: 14px; animation-timing-function: linear; }
  40% { x: 11.99px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: linear; }
  50% { x: 11.99px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: linear; }
  53.33% { x: 9.98px; y: 5px; width: 2.02px; height: 14px; animation-timing-function: linear; }
  56.67% { x: 8.22px; y: 5px; width: 3.78px; height: 14px; animation-timing-function: linear; }
  60% { x: 6.73px; y: 5px; width: 5.27px; height: 14px; animation-timing-function: linear; }
  61.88% { x: 6px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  63.33% { x: 5.48px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  66.67% { x: 4.46px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  70% { x: 3.65px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  73.33% { x: 3.03px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  76.67% { x: 2.57px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  80% { x: 2.27px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  83.33% { x: 2.09px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  86.67% { x: 2.02px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  90% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: linear; }
  100% { x: 2px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-justify-center-small {
  0% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  4% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  7.6% { x: 15.92px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  11.2% { x: 15.66px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  14.8% { x: 15.2px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  18.4% { x: 14.54px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  22% { x: 13.67px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  25.6% { x: 12.58px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  27.27% { x: 12px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  29.2% { x: 12px; y: 7px; width: 5.27px; height: 10px; animation-timing-function: linear; }
  32.8% { x: 12px; y: 7px; width: 3.74px; height: 10px; animation-timing-function: linear; }
  36.4% { x: 12px; y: 7px; width: 1.98px; height: 10px; animation-timing-function: linear; }
  40% { x: 12px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: linear; }
  50% { x: 12px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: linear; }
  53.33% { x: 12px; y: 7px; width: 2.02px; height: 10px; animation-timing-function: linear; }
  56.67% { x: 12px; y: 7px; width: 3.78px; height: 10px; animation-timing-function: linear; }
  60% { x: 12px; y: 7px; width: 5.27px; height: 10px; animation-timing-function: linear; }
  61.88% { x: 12px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  63.33% { x: 12.52px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  66.67% { x: 13.54px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  70% { x: 14.35px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  73.33% { x: 14.97px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  76.67% { x: 15.43px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  80% { x: 15.73px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  83.33% { x: 15.91px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  86.67% { x: 15.98px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  90% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  100% { x: 16px; y: 7px; width: 6px; height: 10px; }
}
@keyframes la-align-horizontal-justify-center-line {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 49% { stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-center .la-align-horizontal-justify-center__big, .la-align-horizontal-justify-center .la-align-horizontal-justify-center__small, .la-align-horizontal-justify-center .la-align-horizontal-justify-center__line { animation: none !important; } }
`

export function AlignHorizontalJustifyCenterIcon({ size = 24, animate, className, ...props }: AlignHorizontalJustifyCenterIconProps) {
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
      className={`la-align-horizontal-justify-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-justify-center__big" width="6" height="14" x="2" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-center__small" width="6" height="10" x="16" y="7" rx="2" />
      <path className="la-align-horizontal-justify-center__line" d="M12 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyCenterIcon
