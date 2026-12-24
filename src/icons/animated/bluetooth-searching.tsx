import type { SVGProps } from 'react'

export interface BluetoothSearchingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Anybody there? The signal on the right fades away, the rune sends one out on the left, gets no answer, and turns
// back to the right, where the signal stays.
const css = `
.la-bluetooth-searching .la-bluetooth-searching__fx-dot, .la-bluetooth-searching .la-bluetooth-searching__fx-arc { opacity: 0; }
.la-bluetooth-searching .la-bluetooth-searching__dot, .la-bluetooth-searching .la-bluetooth-searching__fx-dot { transform-box: fill-box; transform-origin: center; }
.la-bluetooth-searching:hover .la-bluetooth-searching__arc, .la-bluetooth-searching.la-on .la-bluetooth-searching__arc { animation: la-bluetooth-searching-arc 1s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__dot, .la-bluetooth-searching.la-on .la-bluetooth-searching__dot { animation: la-bluetooth-searching-dot 1s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__fx-dot, .la-bluetooth-searching.la-on .la-bluetooth-searching__fx-dot { animation: la-bluetooth-searching-fx-dot 1s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__fx-arc, .la-bluetooth-searching.la-on .la-bluetooth-searching__fx-arc { animation: la-bluetooth-searching-fx-arc 1s both; }
@keyframes la-bluetooth-searching-arc {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  15%, 77% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-searching-dot {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20%, 65% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83%, 100% { transform: none; }
}
@keyframes la-bluetooth-searching-fx-dot {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  70% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  70.5%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-bluetooth-searching-fx-arc {
  0% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  29% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  66% { opacity: 1; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  66.5%, 100% { opacity: 0; stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth-searching .la-bluetooth-searching__arc, .la-bluetooth-searching .la-bluetooth-searching__dot, .la-bluetooth-searching .la-bluetooth-searching__fx-dot, .la-bluetooth-searching .la-bluetooth-searching__fx-arc { animation: none !important; } }
`

export function BluetoothSearchingIcon({ size = 24, animate, className, ...props }: BluetoothSearchingIconProps) {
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
      className={`la-bluetooth-searching${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m7 7 10 10-5 5V2l5 5L7 17" />
      <path className="la-bluetooth-searching__arc" pathLength={1} d="M20.83 14.83a4 4 0 0 0 0-5.66" />
      <path className="la-bluetooth-searching__dot" d="M18 12h.01" />
      <path className="la-bluetooth-searching__fx-arc" pathLength={1} d="M3.17 14.83a4 4 0 0 1 0-5.66" />
      <path className="la-bluetooth-searching__fx-dot" d="M6 12h.01" />
    </svg>
  )
}

export default BluetoothSearchingIcon
