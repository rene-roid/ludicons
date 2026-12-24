import { type SVGProps, useId } from 'react'

export interface RadioOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off air: the slash is drawn back and the transmitter sends out a wave, as radio does, until the slash comes down through it again.
// The healed radio is a copy; a gap in its mask travels with the slash.
const css = `
.la-radio-off .la-radio-off__dot, .la-radio-off .la-radio-off__outer, .la-radio-off .la-radio-off__inner { transform-box: view-box; transform-origin: 12px 12px; }
.la-radio-off .la-radio-off__fx-gone, .la-radio-off .la-radio-off__fx-whole { opacity: 0; }
.la-radio-off:hover .la-radio-off__dot, .la-radio-off.la-on .la-radio-off__dot { animation: la-radio-off-dot 1s both; }
.la-radio-off:hover .la-radio-off__fx-gone, .la-radio-off.la-on .la-radio-off__fx-gone { animation: la-radio-off-fx-gone 1s both; }
.la-radio-off:hover .la-radio-off__outer, .la-radio-off.la-on .la-radio-off__outer { animation: la-radio-off-outer 1s both; }
.la-radio-off:hover .la-radio-off__inner, .la-radio-off.la-on .la-radio-off__inner { animation: la-radio-off-inner 1s both; }
.la-radio-off:hover .la-radio-off__slash, .la-radio-off.la-on .la-radio-off__slash { animation: la-radio-off-slash 1s both; }
.la-radio-off:hover .la-radio-off__gap, .la-radio-off.la-on .la-radio-off__gap { animation: la-radio-off-gap 1s both; }
.la-radio-off:hover .la-radio-off__cut, .la-radio-off.la-on .la-radio-off__cut { animation: la-radio-off-cut 1s both; }
.la-radio-off:hover .la-radio-off__fx-whole, .la-radio-off.la-on .la-radio-off__fx-whole { animation: la-radio-off-fx-whole 1s both; }
@keyframes la-radio-off-dot {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  23% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41%, 100% { transform: none; }
}
@keyframes la-radio-off-fx-gone {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  34.74% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; stroke-width: .4; animation-timing-function: steps(1, end); }
  34.79%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.025; stroke-width: 2; }
}
@keyframes la-radio-off-outer {
  0% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15% { transform: scale(0.6); stroke-width: 3.333; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  20.64% { transform: scale(0.618); stroke-width: 3.235; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  28.16% { transform: scale(0.711); stroke-width: 2.812; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  36.15% { transform: scale(0.847); stroke-width: 2.361; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.14% { transform: scale(0.938); stroke-width: 2.132; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.6% { transform: scale(0.985); stroke-width: 2.03; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  62%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-radio-off-inner {
  0% { transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  15% { transform: scale(0.5); stroke-width: 0; animation-timing-function: linear; }
  20.64% { transform: scale(0.523); stroke-width: 0.392; animation-timing-function: linear; }
  28.16% { transform: scale(0.639); stroke-width: 1.959; animation-timing-function: linear; }
  36.15% { transform: scale(0.809); stroke-width: 2.473; animation-timing-function: linear; }
  44.14% { transform: scale(0.922); stroke-width: 2.168; animation-timing-function: linear; }
  52.6% { transform: scale(0.982); stroke-width: 2.037; animation-timing-function: linear; }
  62%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-radio-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  15% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  79%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-radio-off-gap {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  15% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  79%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-radio-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 1; }
}
@keyframes la-radio-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-radio-off .la-radio-off__dot, .la-radio-off .la-radio-off__fx-gone, .la-radio-off .la-radio-off__outer, .la-radio-off .la-radio-off__inner, .la-radio-off .la-radio-off__slash, .la-radio-off .la-radio-off__gap, .la-radio-off .la-radio-off__cut, .la-radio-off .la-radio-off__fx-whole { animation: none !important; } }
`

export function RadioOffIcon({ size = 24, animate, className, ...props }: RadioOffIconProps) {
  const id = `la-radio-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-radio-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-radio-off__gap" pathLength={1} d="M3.77.23l20 20" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g className="la-radio-off__cut">
        <path d="M13.414 13.414a2 2 0 1 1-2.828-2.828" />
        <path d="M16.247 7.761a6 6 0 0 1 1.744 4.572" />
        <path d="M19.075 4.933a10 10 0 0 1 2.234 10.72" />
        <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
        <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
      </g>
      <g mask={`url(#${id}-cut)`}>
        <g className="la-radio-off__fx-whole">
          <path className="la-radio-off__fx-gone" pathLength={1} d="M19.075 4.933a10 10 0 0 1 0 14.134" />
          <path className="la-radio-off__fx-gone" pathLength={1} d="M4.925 19.067a10 10 0 0 1 0-14.134" />
          <g className="la-radio-off__outer">
            <path className="la-radio-off__fx-whole-s" pathLength={1} d="M19.075 4.933a10 10 0 0 1 0 14.134" />
            <path className="la-radio-off__fx-whole-s" pathLength={1} d="M4.925 19.067a10 10 0 0 1 0-14.134" />
          </g>
          <g className="la-radio-off__inner">
            <path className="la-radio-off__fx-whole-s" d="M16.247 7.761a6 6 0 0 1 0 8.478" />
            <path className="la-radio-off__fx-whole-s" d="M7.753 16.239a6 6 0 0 1 0-8.478" />
          </g>
          <circle className="la-radio-off__fx-whole-s la-radio-off__dot" cx="12" cy="12" r="2" />
        </g>
      </g>
      <path className="la-radio-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default RadioOffIcon
