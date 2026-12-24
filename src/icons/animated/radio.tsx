import type { SVGProps } from 'react'

export interface RadioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On air: the transmitter pulses twice, and each time a new pair of waves leaves it and pushes the pair before it outwards, until
// the outermost one fades off its ends.
const css = `
.la-radio .la-radio__dot, .la-radio .la-radio__outer, .la-radio .la-radio__inner { transform-box: view-box; transform-origin: 12px 12px; }
.la-radio .la-radio__fx-gone { opacity: 0; }
.la-radio:hover .la-radio__dot, .la-radio.la-on .la-radio__dot { animation: la-radio-dot 1s both; }
.la-radio:hover .la-radio__fx-gone, .la-radio.la-on .la-radio__fx-gone { animation: la-radio-fx-gone 1s both; }
.la-radio:hover .la-radio__outer, .la-radio.la-on .la-radio__outer { animation: la-radio-outer 1s both; }
.la-radio:hover .la-radio__inner, .la-radio.la-on .la-radio__inner { animation: la-radio-inner 1s both; }
@keyframes la-radio-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  8% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { transform: none; animation-timing-function: steps(1, end); }
  47% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  55% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73%, 100% { transform: none; }
}
@keyframes la-radio-fx-gone {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  19.74% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: .4; animation-timing-function: steps(1, end); }
  19.79% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: steps(1, end); }
  47% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  67.58% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: .4; animation-timing-function: steps(1, end); }
  67.63%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; }
}
@keyframes la-radio-outer {
  0% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  5.64% { transform: scale(0.618); stroke-width: 3.235; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.16% { transform: scale(0.711); stroke-width: 2.812; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  21.15% { transform: scale(0.847); stroke-width: 2.361; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  29.14% { transform: scale(0.938); stroke-width: 2.132; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  37.6% { transform: scale(0.985); stroke-width: 2.03; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  47% { transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.88% { transform: scale(0.618); stroke-width: 3.235; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.72% { transform: scale(0.711); stroke-width: 2.812; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.05% { transform: scale(0.847); stroke-width: 2.361; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  77.38% { transform: scale(0.938); stroke-width: 2.132; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  86.2% { transform: scale(0.985); stroke-width: 2.03; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  96%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-radio-inner {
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
@media (prefers-reduced-motion: reduce) { .la-radio .la-radio__dot, .la-radio .la-radio__fx-gone, .la-radio .la-radio__outer, .la-radio .la-radio__inner { animation: none !important; } }
`

export function RadioIcon({ size = 24, animate, className, ...props }: RadioIconProps) {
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
      className={`la-radio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-radio__fx-gone" pathLength={1} d="M19.075 4.933a10 10 0 0 1 0 14.134" />
      <path className="la-radio__fx-gone" pathLength={1} d="M4.925 19.067a10 10 0 0 1 0-14.134" />
      <g className="la-radio__outer">
        <path pathLength={1} d="M19.075 4.933a10 10 0 0 1 0 14.134" />
        <path pathLength={1} d="M4.925 19.067a10 10 0 0 1 0-14.134" />
      </g>
      <g className="la-radio__inner">
        <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
        <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
      </g>
      <circle className="la-radio__dot" cx="12" cy="12" r="2" />
    </svg>
  )
}

export default RadioIcon
