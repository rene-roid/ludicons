import type { SVGProps } from 'react'

export interface BluetoothIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Broadcasting: the rune winds back and rocks hard like a transmitter kicking out a signal, and a radio wave
// (__fx arc) leaves each side, rolling outward and wiping away as it goes; it rocks back and kicks a second
// pulse out, then settles upright.
const css = `
.la-bluetooth .la-bluetooth__rock { transform-box: view-box; transform-origin: 12px 12px; }
.la-bluetooth .la-bluetooth__fx-wave-l, .la-bluetooth .la-bluetooth__fx-wave-r { opacity: 0; }
.la-bluetooth:hover .la-bluetooth__rock, .la-bluetooth.la-on .la-bluetooth__rock { animation: la-bluetooth-rock 1s both; }
.la-bluetooth:hover .la-bluetooth__fx-wave-l, .la-bluetooth.la-on .la-bluetooth__fx-wave-l { animation: la-bluetooth-wave-l 1s both; }
.la-bluetooth:hover .la-bluetooth__fx-wave-r, .la-bluetooth.la-on .la-bluetooth__fx-wave-r { animation: la-bluetooth-wave-r 1s both; }
@keyframes la-bluetooth-rock {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  29% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  47% { transform: rotate(-2.5deg); animation-timing-function: ease-in-out; }
  57% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  65%, 100% { transform: none; }
}
@keyframes la-bluetooth-wave-l {
  0%, 16.9% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  17% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  25% { opacity: 1; transform: translateX(-1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  32% { opacity: 1; transform: translateX(-2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  32.1%, 33.9% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  34% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  42% { opacity: 1; transform: translateX(-1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  49% { opacity: 1; transform: translateX(-2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  49.1%, 100% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-wave-r {
  0%, 16.9% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  17% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  25% { opacity: 1; transform: translateX(1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  32% { opacity: 1; transform: translateX(2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  32.1%, 33.9% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  34% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  42% { opacity: 1; transform: translateX(1.5px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  49% { opacity: 1; transform: translateX(2.2px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  49.1%, 100% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth .la-bluetooth__rock, .la-bluetooth .la-bluetooth__fx-wave-l, .la-bluetooth .la-bluetooth__fx-wave-r { animation: none !important; } }
`

export function BluetoothIcon({ size = 24, animate, className, ...props }: BluetoothIconProps) {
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
      className={`la-bluetooth${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bluetooth__rock">
        <path d="m7 7 10 10-5 5V2l5 5L7 17" />
      </g>
      <path className="la-bluetooth__fx-wave-l" pathLength={1} d="M5.51 9.38a7 7 0 0 0 0 5.24" />
      <path className="la-bluetooth__fx-wave-r" pathLength={1} d="M18.49 14.62a7 7 0 0 0 0-5.24" />
    </svg>
  )
}

export default BluetoothIcon
