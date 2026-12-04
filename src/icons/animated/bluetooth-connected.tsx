import type { SVGProps } from 'react'

export interface BluetoothConnectedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paired: the two devices (the side dashes) slide away out of the frame; the rune rocks like a transmitter and
// sends two radio waves (__fx arcs) rolling out toward them; then the left device slides back in from the edge
// and locks into the rune's notch with a click that knocks the rune aside, and the right one does the same.
const css = `
.la-bluetooth-connected .la-bluetooth-connected__rock, .la-bluetooth-connected .la-bluetooth-connected__jolt { transform-box: view-box; transform-origin: 12px 12px; }
.la-bluetooth-connected .la-bluetooth-connected__link-l { transform-box: view-box; transform-origin: 3px 12px; }
.la-bluetooth-connected .la-bluetooth-connected__link-r { transform-box: view-box; transform-origin: 21px 12px; }
.la-bluetooth-connected .la-bluetooth-connected__fx-wave-l, .la-bluetooth-connected .la-bluetooth-connected__fx-wave-r { opacity: 0; }
.la-bluetooth-connected:hover .la-bluetooth-connected__rock, .la-bluetooth-connected.la-on .la-bluetooth-connected__rock { animation: la-bluetooth-connected-rock 1.2s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__jolt, .la-bluetooth-connected.la-on .la-bluetooth-connected__jolt { animation: la-bluetooth-connected-jolt 1.2s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__link-l, .la-bluetooth-connected.la-on .la-bluetooth-connected__link-l { animation: la-bluetooth-connected-link-l 1.2s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__link-r, .la-bluetooth-connected.la-on .la-bluetooth-connected__link-r { animation: la-bluetooth-connected-link-r 1.2s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__fx-wave-l, .la-bluetooth-connected.la-on .la-bluetooth-connected__fx-wave-l { animation: la-bluetooth-connected-wave-l 1.2s both; }
.la-bluetooth-connected:hover .la-bluetooth-connected__fx-wave-r, .la-bluetooth-connected.la-on .la-bluetooth-connected__fx-wave-r { animation: la-bluetooth-connected-wave-r 1.2s both; }
@keyframes la-bluetooth-connected-rock {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15.83% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  24.17% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  39.17% { transform: rotate(-2.5deg); animation-timing-function: ease-in-out; }
  47.5% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  54.17%, 100% { transform: none; }
}
@keyframes la-bluetooth-connected-wave-l {
  0%, 14.08% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  14.17% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  20.83% { opacity: 1; transform: translateX(-1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  26.67% { opacity: 1; transform: translateX(-2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  26.75%, 28.25% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  28.33% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  35% { opacity: 1; transform: translateX(-1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  40.83% { opacity: 1; transform: translateX(-2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  40.92%, 100% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-connected-wave-r {
  0%, 14.08% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  14.17% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  20.83% { opacity: 1; transform: translateX(1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  26.67% { opacity: 1; transform: translateX(2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  26.75%, 28.25% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  28.33% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  35% { opacity: 1; transform: translateX(1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  40.83% { opacity: 1; transform: translateX(2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  40.92%, 100% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-connected-link-l {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12.5%, 46.67% { transform: translateX(-1.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.67% { transform: translateX(2.2px) scaleX(1.1); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  56.67% { transform: translateX(-.3px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  62.5%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-connected-link-r {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12.5%, 56.67% { transform: translateX(1.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.67% { transform: translateX(-2.2px) scaleX(1.1); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  66.67% { transform: translateX(.3px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  72.5%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-connected-jolt {
  0%, 51.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.17% { transform: translateX(1px) rotate(4deg); animation-timing-function: ease-in-out; }
  58.33% { transform: translateX(-.2px) rotate(-1deg); animation-timing-function: ease-in-out; }
  61.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17% { transform: translateX(-1px) rotate(-4deg); animation-timing-function: ease-in-out; }
  68.33% { transform: translateX(.2px) rotate(1deg); animation-timing-function: ease-in-out; }
  74.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth-connected .la-bluetooth-connected__rock, .la-bluetooth-connected .la-bluetooth-connected__jolt, .la-bluetooth-connected .la-bluetooth-connected__link-l, .la-bluetooth-connected .la-bluetooth-connected__link-r, .la-bluetooth-connected .la-bluetooth-connected__fx-wave-l, .la-bluetooth-connected .la-bluetooth-connected__fx-wave-r { animation: none !important; } }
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
      <g className="la-bluetooth-connected__jolt">
        <g className="la-bluetooth-connected__rock">
          <path d="m7 7 10 10-5 5V2l5 5L7 17" />
        </g>
      </g>
      <path className="la-bluetooth-connected__fx-wave-l" pathLength={1} d="M5.51 9.38a7 7 0 0 0 0 5.24" />
      <path className="la-bluetooth-connected__fx-wave-r" pathLength={1} d="M18.49 14.62a7 7 0 0 0 0-5.24" />
      <line className="la-bluetooth-connected__link-r" pathLength={1} x1="18" x2="21" y1="12" y2="12" />
      <line className="la-bluetooth-connected__link-l" pathLength={1} x1="3" x2="6" y1="12" y2="12" />
    </svg>
  )
}

export default BluetoothConnectedIcon
