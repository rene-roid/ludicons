import type { SVGProps } from 'react'

export interface BluetoothSearchingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching: the rune leans toward its signal, looking, and rocks like a transmitter; each kick rolls a pulse
// out to the right, knocking the dot out and then the arc wider, which spring back. Twice, with no answer, and
// the rune straightens up.
const css = `
.la-bluetooth-searching .la-bluetooth-searching__lean { transform-box: view-box; transform-origin: 12px 23px; }
.la-bluetooth-searching .la-bluetooth-searching__rock { transform-box: view-box; transform-origin: 12px 12px; }
.la-bluetooth-searching .la-bluetooth-searching__arc { transform-box: view-box; transform-origin: 18px 12px; }
.la-bluetooth-searching:hover .la-bluetooth-searching__rock, .la-bluetooth-searching.la-on .la-bluetooth-searching__rock { animation: la-bluetooth-searching-rock 1s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__lean, .la-bluetooth-searching.la-on .la-bluetooth-searching__lean { animation: la-bluetooth-searching-lean 1s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__dot, .la-bluetooth-searching.la-on .la-bluetooth-searching__dot { animation: la-bluetooth-searching-dot 1s both; }
.la-bluetooth-searching:hover .la-bluetooth-searching__arc, .la-bluetooth-searching.la-on .la-bluetooth-searching__arc { animation: la-bluetooth-searching-arc 1s both; }
@keyframes la-bluetooth-searching-rock {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  29% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  47% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  57% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  65%, 100% { transform: none; }
}
@keyframes la-bluetooth-searching-lean {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  66% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  78% { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-bluetooth-searching-dot {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22% { transform: translateX(1.4px); animation-timing-function: ease-in-out; }
  28% { transform: translateX(-.3px); animation-timing-function: ease-in-out; }
  32%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: translateX(1.3px); animation-timing-function: ease-in-out; }
  45% { transform: translateX(-.2px); animation-timing-function: ease-in-out; }
  50%, 100% { transform: none; }
}
@keyframes la-bluetooth-searching-arc {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: scale(1.18); animation-timing-function: ease-in-out; }
  31% { transform: scale(.95); animation-timing-function: ease-in-out; }
  34%, 37% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: scale(1.16); animation-timing-function: ease-in-out; }
  49% { transform: scale(.96); animation-timing-function: ease-in-out; }
  55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth-searching .la-bluetooth-searching__rock, .la-bluetooth-searching .la-bluetooth-searching__lean, .la-bluetooth-searching .la-bluetooth-searching__dot, .la-bluetooth-searching .la-bluetooth-searching__arc { animation: none !important; } }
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
      <g className="la-bluetooth-searching__lean">
        <g className="la-bluetooth-searching__rock">
          <path d="m7 7 10 10-5 5V2l5 5L7 17" />
        </g>
      </g>
      <path className="la-bluetooth-searching__arc" d="M20.83 14.83a4 4 0 0 0 0-5.66" />
      <path className="la-bluetooth-searching__dot" d="M18 12h.01" />
    </svg>
  )
}

export default BluetoothSearchingIcon
