import type { SVGProps } from 'react'

export interface BluetoothOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bluetooth off: the slash pulls back and the cuts in the rune heal (__fx patches); the rune rocks like a
// transmitter and the first radio waves (__fx arcs) start to roll out, but the slash slices back down: the waves
// vanish at once and the rune is knocked over, held leaning under the blow with a shiver, then wobbles back
// upright and only then is cut again (so its cut ends never leave the slash's line).
const css = `
.la-bluetooth-off .la-bluetooth-off__knock { transform-box: view-box; transform-origin: 12px 22px; }
.la-bluetooth-off .la-bluetooth-off__rock { transform-box: view-box; transform-origin: 12px 12px; }
.la-bluetooth-off .la-bluetooth-off__fx-patch-cross, .la-bluetooth-off .la-bluetooth-off__fx-patch-gap { opacity: 0; }
.la-bluetooth-off .la-bluetooth-off__fx-wave-l, .la-bluetooth-off .la-bluetooth-off__fx-wave-r { opacity: 0; }
.la-bluetooth-off:hover .la-bluetooth-off__knock, .la-bluetooth-off.la-on .la-bluetooth-off__knock { animation: la-bluetooth-off-knock 1s both; }
.la-bluetooth-off:hover .la-bluetooth-off__rock, .la-bluetooth-off.la-on .la-bluetooth-off__rock { animation: la-bluetooth-off-rock 1s both; }
.la-bluetooth-off:hover .la-bluetooth-off__slash, .la-bluetooth-off.la-on .la-bluetooth-off__slash { animation: la-bluetooth-off-slash 1s both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-patch-cross, .la-bluetooth-off.la-on .la-bluetooth-off__fx-patch-cross { animation: la-bluetooth-off-patch-cross 1s steps(1, end) both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-patch-gap, .la-bluetooth-off.la-on .la-bluetooth-off__fx-patch-gap { animation: la-bluetooth-off-patch-gap 1s steps(1, end) both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-wave-l, .la-bluetooth-off.la-on .la-bluetooth-off__fx-wave-l { animation: la-bluetooth-off-wave-l 1s both; }
.la-bluetooth-off:hover .la-bluetooth-off__fx-wave-r, .la-bluetooth-off.la-on .la-bluetooth-off__fx-wave-r { animation: la-bluetooth-off-wave-r 1s both; }
@keyframes la-bluetooth-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  10%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bluetooth-off-patch-cross {
  0% { opacity: 0; }
  1% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-bluetooth-off-patch-gap {
  0% { opacity: 0; }
  7.5% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-bluetooth-off-rock {
  0%, 11% { transform: none; animation-timing-function: ease-in-out; }
  21% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  38% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-bluetooth-off-wave-l {
  0%, 25.9% { opacity: 0; transform: none; }
  26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  46.9% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bluetooth-off-wave-r {
  0%, 25.9% { opacity: 0; transform: none; }
  26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  46.9% { opacity: 1; transform: translateX(1.6px); animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bluetooth-off-knock {
  0%, 47% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  55% { transform: rotate(7.8deg); animation-timing-function: ease-in-out; }
  58% { transform: rotate(8.8deg); animation-timing-function: ease-in-out; }
  61% { transform: rotate(7.9deg); animation-timing-function: ease-in-out; }
  64% { transform: rotate(8.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  77% { transform: rotate(1.2deg); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bluetooth-off .la-bluetooth-off__knock, .la-bluetooth-off .la-bluetooth-off__rock, .la-bluetooth-off .la-bluetooth-off__slash, .la-bluetooth-off .la-bluetooth-off__fx-patch-cross, .la-bluetooth-off .la-bluetooth-off__fx-patch-gap, .la-bluetooth-off .la-bluetooth-off__fx-wave-l, .la-bluetooth-off .la-bluetooth-off__fx-wave-r { animation: none !important; } }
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
      <g className="la-bluetooth-off__knock">
        <g className="la-bluetooth-off__rock">
          <path d="m17 17-5 5V12l-5 5" />
          <path d="M14.5 9.5 17 7l-5-5v4.5" />
          <path className="la-bluetooth-off__fx-patch-cross" d="m7 7 10 10" />
          <path className="la-bluetooth-off__fx-patch-gap" d="M12 6.5V12M14.5 9.5 12 12" />
        </g>
      </g>
      <path className="la-bluetooth-off__fx-wave-l" d="M5.51 9.38a7 7 0 0 0 0 5.24" />
      <path className="la-bluetooth-off__fx-wave-r" d="M18.49 14.62a7 7 0 0 0 0-5.24" />
      <path className="la-bluetooth-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default BluetoothOffIcon
