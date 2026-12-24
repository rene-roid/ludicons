import { type SVGProps } from 'react'

export interface SplitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One becomes two: the two arrows run back down their lines and close up into a single one, which shoots up the stem and splits at the
// fork, one arrow to each corner. The heads ride on the lines, turning as they turn.
const css = `
.la-split .la-split__left { transform-box: view-box; transform-origin: 3px 3px; }
.la-split .la-split__right { transform-box: view-box; transform-origin: 21px 3px; }
.la-split:hover .la-split__left, .la-split.la-on .la-split__left { animation: la-split-left 0.9s both; }
.la-split:hover .la-split__right, .la-split.la-on .la-split__right { animation: la-split-right 0.9s both; }
.la-split:hover .la-split__stem, .la-split.la-on .la-split__stem { animation: la-split-stem 0.9s both; }
.la-split:hover .la-split__branch, .la-split.la-on .la-split__branch { animation: la-split-branch 0.9s both; }
@keyframes la-split-left {
  0% { transform: none; animation-timing-function: linear; }
  3.43% { transform: translate(0.31px, 0.31px) rotate(0deg); animation-timing-function: linear; }
  7% { transform: translate(1.22px, 1.22px) rotate(0deg); animation-timing-function: linear; }
  10.43% { transform: translate(2.75px, 2.75px) rotate(0deg); animation-timing-function: linear; }
  21% { transform: translate(8.96px, 10.11px) rotate(36.53deg); animation-timing-function: linear; }
  24.43% { transform: translate(9px, 12.27px) rotate(45deg); animation-timing-function: linear; }
  28% { transform: translate(9px, 13.57px) rotate(45deg); animation-timing-function: linear; }
  31.43% { transform: translate(9px, 14px) rotate(45deg); animation-timing-function: linear; }
  40% { transform: translate(9px, 14px) rotate(45deg); animation-timing-function: linear; }
  43.57% { transform: translate(9px, 13.59px) rotate(45deg); animation-timing-function: linear; }
  47.29% { transform: translate(9px, 12.77px) rotate(45deg); animation-timing-function: linear; }
  50.86% { transform: translate(9px, 11.64px) rotate(45deg); animation-timing-function: linear; }
  54.57% { transform: translate(8.98px, 10.27px) rotate(38.76deg); animation-timing-function: linear; }
  65.43% { transform: translate(2.51px, 2.51px) rotate(0deg); animation-timing-function: linear; }
  69.14% { transform: translate(1.06px, 1.06px) rotate(0deg); animation-timing-function: linear; }
  72.71% { transform: translate(0.31px, 0.31px) rotate(0deg); animation-timing-function: linear; }
  76.43% { transform: translate(0.04px, 0.04px) rotate(0deg); animation-timing-function: linear; }
  80%, 100% { transform: none; }
}
@keyframes la-split-right {
  0% { transform: none; animation-timing-function: linear; }
  3.43% { transform: translate(-0.31px, 0.31px) rotate(0deg); animation-timing-function: linear; }
  7% { transform: translate(-1.22px, 1.22px) rotate(0deg); animation-timing-function: linear; }
  10.43% { transform: translate(-2.75px, 2.75px) rotate(0deg); animation-timing-function: linear; }
  21% { transform: translate(-8.96px, 10.11px) rotate(-36.53deg); animation-timing-function: linear; }
  24.43% { transform: translate(-9px, 12.27px) rotate(-45deg); animation-timing-function: linear; }
  28% { transform: translate(-9px, 13.57px) rotate(-45deg); animation-timing-function: linear; }
  31.43% { transform: translate(-9px, 14px) rotate(-45deg); animation-timing-function: linear; }
  40% { transform: translate(-9px, 14px) rotate(-45deg); animation-timing-function: linear; }
  43.57% { transform: translate(-9px, 13.59px) rotate(-45deg); animation-timing-function: linear; }
  47.29% { transform: translate(-9px, 12.77px) rotate(-45deg); animation-timing-function: linear; }
  50.86% { transform: translate(-9px, 11.64px) rotate(-45deg); animation-timing-function: linear; }
  54.57% { transform: translate(-8.98px, 10.27px) rotate(-38.76deg); animation-timing-function: linear; }
  65.43% { transform: translate(-2.51px, 2.51px) rotate(0deg); animation-timing-function: linear; }
  69.14% { transform: translate(-1.06px, 1.06px) rotate(0deg); animation-timing-function: linear; }
  72.71% { transform: translate(-0.31px, 0.31px) rotate(0deg); animation-timing-function: linear; }
  76.43% { transform: translate(-0.04px, 0.04px) rotate(0deg); animation-timing-function: linear; }
  80%, 100% { transform: none; }
}
@keyframes la-split-stem {
  0% { stroke-dasharray: 22.61 60; animation-timing-function: linear; }
  3.43% { stroke-dasharray: 22.18 60; animation-timing-function: linear; }
  7% { stroke-dasharray: 20.88 60; animation-timing-function: linear; }
  10.43% { stroke-dasharray: 18.72 60; animation-timing-function: linear; }
  21% { stroke-dasharray: 8.99 60; animation-timing-function: linear; }
  24.43% { stroke-dasharray: 6.83 60; animation-timing-function: linear; }
  28% { stroke-dasharray: 5.53 60; animation-timing-function: linear; }
  31.43% { stroke-dasharray: 5.1 60; animation-timing-function: linear; }
  40% { stroke-dasharray: 5.1 60; animation-timing-function: linear; }
  43.57% { stroke-dasharray: 5.51 60; animation-timing-function: linear; }
  47.29% { stroke-dasharray: 6.33 60; animation-timing-function: linear; }
  50.86% { stroke-dasharray: 7.46 60; animation-timing-function: linear; }
  54.57% { stroke-dasharray: 8.84 60; animation-timing-function: linear; }
  65.43% { stroke-dasharray: 19.07 60; animation-timing-function: linear; }
  69.14% { stroke-dasharray: 21.12 60; animation-timing-function: linear; }
  72.71% { stroke-dasharray: 22.17 60; animation-timing-function: linear; }
  76.43% { stroke-dasharray: 22.56 60; animation-timing-function: linear; }
  80%, 100% { stroke-dasharray: 22.61 60; }
}
@keyframes la-split-branch {
  0% { opacity: 1; stroke-dasharray: 8.54 60; animation-timing-function: linear; }
  3.43% { opacity: 1; stroke-dasharray: 8.1 60; animation-timing-function: linear; }
  7% { opacity: 1; stroke-dasharray: 6.81 60; animation-timing-function: linear; }
  10.43% { opacity: 1; stroke-dasharray: 4.64 60; animation-timing-function: linear; }
  20% { opacity: 1; stroke-dasharray: .1 60; animation-timing-function: steps(1, end); }
  21% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  24.43% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  28% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  31.43% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  40% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  43.57% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  47.29% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  50.86% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: linear; }
  54.57% { opacity: 0; stroke-dasharray: .1 60; animation-timing-function: steps(1, end); }
  57% { opacity: 1; stroke-dasharray: .1 60; animation-timing-function: linear; }
  65.43% { opacity: 1; stroke-dasharray: 4.99 60; animation-timing-function: linear; }
  69.14% { opacity: 1; stroke-dasharray: 7.04 60; animation-timing-function: linear; }
  72.71% { opacity: 1; stroke-dasharray: 8.09 60; animation-timing-function: linear; }
  76.43% { opacity: 1; stroke-dasharray: 8.48 60; animation-timing-function: linear; }
  80%, 100% { opacity: 1; stroke-dasharray: 8.54 60; }
}
@media (prefers-reduced-motion: reduce) { .la-split .la-split__left, .la-split .la-split__right, .la-split .la-split__stem, .la-split .la-split__branch { animation: none !important; } }
`

export function SplitIcon({ size = 24, animate, className, ...props }: SplitIconProps) {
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
      className={`la-split${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-split__right" d="M16 3h5v5" />
      <path className="la-split__left" d="M8 3H3v5" />
      <path className="la-split__stem" d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
      <path className="la-split__branch" d="m15 9 6-6" />
    </svg>
  )
}

export default SplitIcon
