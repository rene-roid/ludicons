import type { SVGProps } from 'react'

export interface BluetoothOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back and the rune heals, a signal starts to go out from it on both sides, but the
// slash strikes down again, cuts the rune and the waves die away.
const css = `
.la-bluetooth-off .la-bluetooth-off__fx-cross, .la-bluetooth-off .la-bluetooth-off__fx-gap, .la-bluetooth-off .la-bluetooth-off__fx-near-l, .la-bluetooth-off .la-bluetooth-off__fx-near-r, .la-bluetooth-off .la-bluetooth-off__fx-far-l, .la-bluetooth-off .la-bluetooth-off__fx-far-r { opacity: 0; }
.la-bluetooth-off:hover .la-bluetooth-off__slash, .la-bluetooth-off.la-on .la-bluetooth-off__slash { animation: la-bluetooth-off-slash 0.95s both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-cross, .la-bluetooth-off.la-on .la-bluetooth-off__fx-cross { animation: la-bluetooth-off-cross 0.95s both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-gap, .la-bluetooth-off.la-on .la-bluetooth-off__fx-gap { animation: la-bluetooth-off-gap 0.95s both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-near-l, .la-bluetooth-off.la-on .la-bluetooth-off__fx-near-l, .la-bluetooth-off:hover .la-bluetooth-off__fx-near-r, .la-bluetooth-off.la-on .la-bluetooth-off__fx-near-r { animation: la-bluetooth-off-near-l 0.95s both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-far-l, .la-bluetooth-off.la-on .la-bluetooth-off__fx-far-l, .la-bluetooth-off:hover .la-bluetooth-off__fx-far-r, .la-bluetooth-off.la-on .la-bluetooth-off__fx-far-r { animation: la-bluetooth-off-far-l 0.95s both; }
@keyframes la-bluetooth-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  13.68%, 48.42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.95%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-off-cross {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.53% { opacity: 1; animation-timing-function: steps(1, end); }
  63.16%, 100% { opacity: 0; }
}
@keyframes la-bluetooth-off-gap {
  0% { opacity: 0; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  6.32% { opacity: 1; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.79%, 55.79% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  72.63% { opacity: 1; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.68%, 100% { opacity: 0; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-off-near-l {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  16.84% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.58%, 55.79% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  73.68% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  74.21%, 100% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; }
}
@keyframes la-bluetooth-off-far-l {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  27.37% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11%, 58.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  80% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  80.53%, 100% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth-off .la-bluetooth-off__slash, .la-bluetooth-off .la-bluetooth-off__fx-cross, .la-bluetooth-off .la-bluetooth-off__fx-gap, .la-bluetooth-off .la-bluetooth-off__fx-near-l, .la-bluetooth-off .la-bluetooth-off__fx-near-r, .la-bluetooth-off .la-bluetooth-off__fx-far-l, .la-bluetooth-off .la-bluetooth-off__fx-far-r { animation: none !important; } }
`

export function BluetoothOffIcon({ size = 24, animate, className, ...props }: BluetoothOffIconProps) {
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
      className={`la-bluetooth-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m17 17-5 5V12l-5 5" />
      <path d="M14.5 9.5 17 7l-5-5v4.5" />
      <path className="la-bluetooth-off__fx-cross" d="m7 7 10 10" />
      <path className="la-bluetooth-off__fx-gap" pathLength={1} d="M12 6.5V12" />
      <path className="la-bluetooth-off__fx-gap" pathLength={1} d="M14.5 9.5 12 12" />
      <path className="la-bluetooth-off__fx-near-l" pathLength={1} d="M5.51 9.38a7 7 0 0 0 0 5.24" />
      <path className="la-bluetooth-off__fx-near-r" pathLength={1} d="M18.49 14.62a7 7 0 0 0 0-5.24" />
      <path className="la-bluetooth-off__fx-far-l" pathLength={1} d="M3.01 7.62a10 10 0 0 0 0 8.76" />
      <path className="la-bluetooth-off__fx-far-r" pathLength={1} d="M20.99 16.38a10 10 0 0 0 0-8.76" />
      <path className="la-bluetooth-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default BluetoothOffIcon
