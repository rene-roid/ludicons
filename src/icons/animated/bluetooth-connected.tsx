import type { SVGProps } from 'react'

export interface BluetoothConnectedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paired: the two devices (the side dashes) back away, the rune calls them with its waves on both sides, and they
// slide back in and lock into place, first one and then the other.
const css = `
.la-bluetooth-connected .la-bluetooth-connected__fx-near-l, .la-bluetooth-connected .la-bluetooth-connected__fx-near-r, .la-bluetooth-connected .la-bluetooth-connected__fx-far-l, .la-bluetooth-connected .la-bluetooth-connected__fx-far-r { opacity: 0; }
.la-bluetooth-connected:hover .la-bluetooth-connected__link-l, .la-bluetooth-connected.la-on .la-bluetooth-connected__link-l { animation: la-bluetooth-connected-link-l 1.05s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__link-r, .la-bluetooth-connected.la-on .la-bluetooth-connected__link-r { animation: la-bluetooth-connected-link-r 1.05s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__fx-near-l, .la-bluetooth-connected.la-on .la-bluetooth-connected__fx-near-l, .la-bluetooth-connected:hover .la-bluetooth-connected__fx-near-r, .la-bluetooth-connected.la-on .la-bluetooth-connected__fx-near-r { animation: la-bluetooth-connected-near-l 1.05s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__fx-far-l, .la-bluetooth-connected.la-on .la-bluetooth-connected__fx-far-l, .la-bluetooth-connected:hover .la-bluetooth-connected__fx-far-r, .la-bluetooth-connected.la-on .la-bluetooth-connected__fx-far-r { animation: la-bluetooth-connected-far-l 1.05s both; }
@keyframes la-bluetooth-connected-link-l {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29%, 59.05% { transform: translateX(-1.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.81%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-connected-link-r {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29%, 70.48% { transform: translateX(1.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.24%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-connected-near-l {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  12.38% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.57%, 38.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  54.29% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  54.76%, 100% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; }
}
@keyframes la-bluetooth-connected-far-l {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  24.76% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.95%, 48.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  65.71% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  66.19%, 100% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth-connected .la-bluetooth-connected__link-l, .la-bluetooth-connected .la-bluetooth-connected__link-r, .la-bluetooth-connected .la-bluetooth-connected__fx-near-l, .la-bluetooth-connected .la-bluetooth-connected__fx-near-r, .la-bluetooth-connected .la-bluetooth-connected__fx-far-l, .la-bluetooth-connected .la-bluetooth-connected__fx-far-r { animation: none !important; } }
`

export function BluetoothConnectedIcon({ size = 24, animate, className, ...props }: BluetoothConnectedIconProps) {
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
      className={`la-bluetooth-connected${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m7 7 10 10-5 5V2l5 5L7 17" />
      <path className="la-bluetooth-connected__fx-near-l" pathLength={1} d="M5.51 9.38a7 7 0 0 0 0 5.24" />
      <path className="la-bluetooth-connected__fx-near-r" pathLength={1} d="M18.49 14.62a7 7 0 0 0 0-5.24" />
      <path className="la-bluetooth-connected__fx-far-l" pathLength={1} d="M3.01 7.62a10 10 0 0 0 0 8.76" />
      <path className="la-bluetooth-connected__fx-far-r" pathLength={1} d="M20.99 16.38a10 10 0 0 0 0-8.76" />
      <line className="la-bluetooth-connected__link-r" pathLength={1} x1="18" x2="21" y1="12" y2="12" />
      <line className="la-bluetooth-connected__link-l" pathLength={1} x1="3" x2="6" y1="12" y2="12" />
    </svg>
  )
}

export default BluetoothConnectedIcon
