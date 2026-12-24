import type { SVGProps } from 'react'

export interface BluetoothIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Broadcasting: a signal goes out from the rune on both sides, one wave and then a wider one, and rolls away in the
// same order.
const css = `
.la-bluetooth .la-bluetooth__fx-near-l, .la-bluetooth .la-bluetooth__fx-near-r, .la-bluetooth .la-bluetooth__fx-far-l, .la-bluetooth .la-bluetooth__fx-far-r { opacity: 0; }
.la-bluetooth:hover .la-bluetooth__fx-near-l, .la-bluetooth.la-on .la-bluetooth__fx-near-l, .la-bluetooth:hover .la-bluetooth__fx-near-r, .la-bluetooth.la-on .la-bluetooth__fx-near-r { animation: la-bluetooth-near-l 0.9s both; }
.la-bluetooth:hover .la-bluetooth__fx-far-l, .la-bluetooth.la-on .la-bluetooth__fx-far-l, .la-bluetooth:hover .la-bluetooth__fx-far-r, .la-bluetooth.la-on .la-bluetooth__fx-far-r { animation: la-bluetooth-far-l 0.9s both; }
@keyframes la-bluetooth-near-l {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  8.89% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.78%, 55.56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  74.44% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; }
}
@keyframes la-bluetooth-far-l {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 67.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  87.78% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth .la-bluetooth__fx-near-l, .la-bluetooth .la-bluetooth__fx-near-r, .la-bluetooth .la-bluetooth__fx-far-l, .la-bluetooth .la-bluetooth__fx-far-r { animation: none !important; } }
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
      <path d="m7 7 10 10-5 5V2l5 5L7 17" />
      <path className="la-bluetooth__fx-near-l" pathLength={1} d="M5.51 9.38a7 7 0 0 0 0 5.24" />
      <path className="la-bluetooth__fx-near-r" pathLength={1} d="M18.49 14.62a7 7 0 0 0 0-5.24" />
      <path className="la-bluetooth__fx-far-l" pathLength={1} d="M3.01 7.62a10 10 0 0 0 0 8.76" />
      <path className="la-bluetooth__fx-far-r" pathLength={1} d="M20.99 16.38a10 10 0 0 0 0-8.76" />
    </svg>
  )
}

export default BluetoothIcon
