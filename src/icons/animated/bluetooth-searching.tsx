import type { SVGProps } from 'react'

export interface BluetoothSearchingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Anybody there? The rune kicks out a ping to the right, listens, tries the left, and then hears back on the right
// again, where the signal stays.
const css = `
.la-bluetooth-searching .la-bluetooth-searching__fx-arc, .la-bluetooth-searching .la-bluetooth-searching__fx-dot { opacity: 0; }
.la-bluetooth-searching .la-bluetooth-searching__rock { transform-box: view-box; transform-origin: 12px 12px; }
.la-bluetooth-searching:hover .la-bluetooth-searching__rock, .la-bluetooth-searching.la-on .la-bluetooth-searching__rock { animation: la-bluetooth-searching-rock 1.2s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__dot, .la-bluetooth-searching.la-on .la-bluetooth-searching__dot { animation: la-bluetooth-searching-dot 1.2s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__arc, .la-bluetooth-searching.la-on .la-bluetooth-searching__arc { animation: la-bluetooth-searching-arc 1.2s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__fx-dot, .la-bluetooth-searching.la-on .la-bluetooth-searching__fx-dot { animation: la-bluetooth-searching-fx-dot 1.2s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__fx-arc, .la-bluetooth-searching.la-on .la-bluetooth-searching__fx-arc { animation: la-bluetooth-searching-fx-arc 1.2s both; }
@keyframes la-bluetooth-searching-rock {
  0% { transform: none; animation-timing-function: ease-in-out; }
  7.5% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  13.33% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  37.5% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  43.33% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  67.5% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  73.33% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-bluetooth-searching-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; animation-timing-function: steps(1, end); }
  28.33% { opacity: 0; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 1; }
}
@keyframes la-bluetooth-searching-arc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  31.67% { opacity: 0; animation-timing-function: steps(1, end); }
  79.17%, 100% { opacity: 1; }
}
@keyframes la-bluetooth-searching-fx-dot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; animation-timing-function: steps(1, end); }
  58.33%, 100% { opacity: 0; }
}
@keyframes la-bluetooth-searching-fx-arc {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  61.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth-searching .la-bluetooth-searching__rock, .la-bluetooth-searching .la-bluetooth-searching__dot, .la-bluetooth-searching .la-bluetooth-searching__arc, .la-bluetooth-searching .la-bluetooth-searching__fx-dot, .la-bluetooth-searching .la-bluetooth-searching__fx-arc { animation: none !important; } }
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
      <g className="la-bluetooth-searching__rock">
        <path d="m7 7 10 10-5 5V2l5 5L7 17" />
      </g>
      <path className="la-bluetooth-searching__arc" d="M20.83 14.83a4 4 0 0 0 0-5.66" />
      <path className="la-bluetooth-searching__dot" d="M18 12h.01" />
      <path className="la-bluetooth-searching__fx-arc" d="M3.17 14.83a4 4 0 0 1 0-5.66" />
      <path className="la-bluetooth-searching__fx-dot" d="M6 12h.01" />
    </svg>
  )
}

export default BluetoothSearchingIcon
