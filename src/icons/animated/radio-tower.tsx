import type { SVGProps } from 'react'

export interface RadioTowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On air, as radio: the mast pulses twice, and each time a new pair of waves leaves it and pushes the pair before it outwards,
// until the outermost one fades off its ends.
const css = `
.la-radio-tower .la-radio-tower__dot, .la-radio-tower .la-radio-tower__outer-r, .la-radio-tower .la-radio-tower__outer-l, .la-radio-tower .la-radio-tower__inner { transform-box: view-box; transform-origin: 12px 9px; }
.la-radio-tower .la-radio-tower__fx-gone { opacity: 0; }
.la-radio-tower:hover .la-radio-tower__dot, .la-radio-tower.la-on .la-radio-tower__dot { animation: la-radio-tower-dot 1s both; }
.la-radio-tower:hover .la-radio-tower__fx-gone, .la-radio-tower.la-on .la-radio-tower__fx-gone { animation: la-radio-tower-fx-gone 1s both; }
.la-radio-tower:hover .la-radio-tower__inner, .la-radio-tower.la-on .la-radio-tower__inner { animation: la-radio-tower-inner 1s both; }
.la-radio-tower:hover .la-radio-tower__outer-r, .la-radio-tower.la-on .la-radio-tower__outer-r { animation: la-radio-tower-outer-r 1s both; }
.la-radio-tower:hover .la-radio-tower__outer-l, .la-radio-tower.la-on .la-radio-tower__outer-l { animation: la-radio-tower-outer-l 1s both; }
@keyframes la-radio-tower-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  8% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { transform: none; animation-timing-function: steps(1, end); }
  47% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  55% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73%, 100% { transform: none; }
}
@keyframes la-radio-tower-fx-gone {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  19.74% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: .4; animation-timing-function: steps(1, end); }
  19.79% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: steps(1, end); }
  47% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  67.58% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: .4; animation-timing-function: steps(1, end); }
  67.63%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; }
}
@keyframes la-radio-tower-inner {
  0% { transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  0.1% { transform: scale(0.5); stroke-width: 0; animation-timing-function: linear; }
  5.64% { transform: scale(0.523); stroke-width: 0.392; animation-timing-function: linear; }
  13.16% { transform: scale(0.639); stroke-width: 1.959; animation-timing-function: linear; }
  21.15% { transform: scale(0.809); stroke-width: 2.473; animation-timing-function: linear; }
  29.14% { transform: scale(0.922); stroke-width: 2.168; animation-timing-function: linear; }
  37.6% { transform: scale(0.982); stroke-width: 2.037; animation-timing-function: linear; }
  47% { transform: scale(0.5); stroke-width: 0; animation-timing-function: linear; }
  52.88% { transform: scale(0.523); stroke-width: 0.392; animation-timing-function: linear; }
  60.72% { transform: scale(0.639); stroke-width: 1.959; animation-timing-function: linear; }
  69.05% { transform: scale(0.809); stroke-width: 2.473; animation-timing-function: linear; }
  77.38% { transform: scale(0.922); stroke-width: 2.168; animation-timing-function: linear; }
  86.2% { transform: scale(0.982); stroke-width: 2.037; animation-timing-function: linear; }
  96%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-radio-tower-outer-r {
  0% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 0.86 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  5.64% { transform: scale(0.618); stroke-width: 3.235; stroke-dasharray: 0.869 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.16% { transform: scale(0.711); stroke-width: 2.812; stroke-dasharray: 0.913 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.15% { transform: scale(0.847); stroke-width: 2.361; stroke-dasharray: 0.977 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  29.14% { transform: scale(0.938); stroke-width: 2.132; stroke-dasharray: 1.021 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  37.6% { transform: scale(0.985); stroke-width: 2.03; stroke-dasharray: 1.043 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  47% { transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 0.86 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.88% { transform: scale(0.618); stroke-width: 3.235; stroke-dasharray: 0.869 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.72% { transform: scale(0.711); stroke-width: 2.812; stroke-dasharray: 0.913 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.05% { transform: scale(0.847); stroke-width: 2.361; stroke-dasharray: 0.977 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  77.38% { transform: scale(0.938); stroke-width: 2.132; stroke-dasharray: 1.021 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  86.2% { transform: scale(0.985); stroke-width: 2.03; stroke-dasharray: 1.043 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  96%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-radio-tower-outer-l {
  0% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.14; animation-timing-function: linear; }
  5.64% { transform: scale(0.618); stroke-width: 3.235; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.131; animation-timing-function: linear; }
  13.16% { transform: scale(0.711); stroke-width: 2.812; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.087; animation-timing-function: linear; }
  21.15% { transform: scale(0.847); stroke-width: 2.361; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.023; animation-timing-function: linear; }
  29.14% { transform: scale(0.938); stroke-width: 2.132; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.021; animation-timing-function: linear; }
  37.6% { transform: scale(0.985); stroke-width: 2.03; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.043; animation-timing-function: linear; }
  47% { transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.14; animation-timing-function: linear; }
  52.88% { transform: scale(0.618); stroke-width: 3.235; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.131; animation-timing-function: linear; }
  60.72% { transform: scale(0.711); stroke-width: 2.812; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.087; animation-timing-function: linear; }
  69.05% { transform: scale(0.847); stroke-width: 2.361; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.023; animation-timing-function: linear; }
  77.38% { transform: scale(0.938); stroke-width: 2.132; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.021; animation-timing-function: linear; }
  86.2% { transform: scale(0.985); stroke-width: 2.03; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.043; animation-timing-function: linear; }
  96%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-radio-tower .la-radio-tower__dot, .la-radio-tower .la-radio-tower__fx-gone, .la-radio-tower .la-radio-tower__inner, .la-radio-tower .la-radio-tower__outer-r, .la-radio-tower .la-radio-tower__outer-l { animation: none !important; } }
`

export function RadioTowerIcon({ size = 24, animate, className, ...props }: RadioTowerIconProps) {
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
      className={`la-radio-tower${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-radio-tower__fx-gone" pathLength={1} d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
      <path className="la-radio-tower__fx-gone" pathLength={1} d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
      <path className="la-radio-tower__outer-l" pathLength={1} d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
      <path className="la-radio-tower__outer-r" pathLength={1} d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
      <g className="la-radio-tower__inner">
        <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />
        <path d="M16.2 4.8c2 2 2.26 5.11.8 7.47" />
      </g>
      <circle className="la-radio-tower__dot" cx="12" cy="9" r="2" />
      <path d="M9.5 18h5" />
      <path d="m8 22 4-11 4 11" />
    </svg>
  )
}

export default RadioTowerIcon
