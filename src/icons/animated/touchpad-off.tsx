import type { SVGProps } from 'react'

export interface TouchpadOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls back into its corner and the touchpad heals whole; a fingertip swipes across it like the plain
// touchpad, but the slash strikes down before the click: the finger is gone, each cut opens as the slash reaches it,
// and the pad is knocked a pixel.
const css = `
.la-touchpad-off .la-touchpad-off__fx-finger, .la-touchpad-off .la-touchpad-off__fx-tl, .la-touchpad-off .la-touchpad-off__fx-mid, .la-touchpad-off .la-touchpad-off__fx-br { opacity: 0; }
.la-touchpad-off:hover .la-touchpad-off__sign, .la-touchpad-off.la-on .la-touchpad-off__sign { animation: la-touchpad-off-jolt 1.15s steps(1, end) both; }
.la-touchpad-off:hover .la-touchpad-off__fx-finger, .la-touchpad-off.la-on .la-touchpad-off__fx-finger { animation: la-touchpad-off-touch 1.15s steps(1, end) both, la-touchpad-off-swipe 1.15s both; }
.la-touchpad-off:hover .la-touchpad-off__fx-tl, .la-touchpad-off.la-on .la-touchpad-off__fx-tl { animation: la-touchpad-off-tl 1.15s steps(1, end) both; }
.la-touchpad-off:hover .la-touchpad-off__fx-mid, .la-touchpad-off.la-on .la-touchpad-off__fx-mid { animation: la-touchpad-off-mid 1.15s steps(1, end) both; }
.la-touchpad-off:hover .la-touchpad-off__fx-br, .la-touchpad-off.la-on .la-touchpad-off__fx-br { animation: la-touchpad-off-br 1.15s steps(1, end) both; }
.la-touchpad-off:hover .la-touchpad-off__slash, .la-touchpad-off.la-on .la-touchpad-off__slash { animation: la-touchpad-off-slash 1.15s both; }
.la-touchpad-off:hover .la-touchpad-off__gate, .la-touchpad-off.la-on .la-touchpad-off__gate { animation: la-touchpad-off-gate 1.15s steps(1, end) both; }
@keyframes la-touchpad-off-jolt {
  0% { transform: none; }
  70% { transform: translate(1px, 1px); }
  80%, 100% { transform: none; }
}
@keyframes la-touchpad-off-touch {
  0% { opacity: 0; }
  15% { opacity: 1; }
  64%, 100% { opacity: 0; }
}
@keyframes la-touchpad-off-swipe {
  0%, 25% { stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  40% { stroke-dasharray: 7 30; stroke-dashoffset: -1.5; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  60%, 100% { stroke-dasharray: .01 30; stroke-dashoffset: -10.35; }
}
@keyframes la-touchpad-off-tl {
  0% { opacity: 0; }
  12.7% { opacity: 1; }
  66.1%, 100% { opacity: 0; }
}
@keyframes la-touchpad-off-mid {
  0% { opacity: 0; }
  9.8% { opacity: 1; }
  69.3%, 100% { opacity: 0; }
}
@keyframes la-touchpad-off-br {
  0% { opacity: 0; }
  6.6% { opacity: 1; }
  69.9%, 100% { opacity: 0; }
}
@keyframes la-touchpad-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  13%, 61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-touchpad-off-gate {
  0% { opacity: 1; }
  12.6% { opacity: 0; }
  63%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-touchpad-off .la-touchpad-off__sign, .la-touchpad-off .la-touchpad-off__fx-finger, .la-touchpad-off .la-touchpad-off__fx-tl, .la-touchpad-off .la-touchpad-off__fx-mid, .la-touchpad-off .la-touchpad-off__fx-br, .la-touchpad-off .la-touchpad-off__slash, .la-touchpad-off .la-touchpad-off__gate { animation: none !important; } }
`

export function TouchpadOffIcon({ size = 24, animate, className, ...props }: TouchpadOffIconProps) {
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
      className={`la-touchpad-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-touchpad-off__sign">
        <path d="M12 20v-6" />
        <path d="M19.656 14H22" />
        <path d="M2 14h12" />
        <path d="M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" />
        <path d="M9.656 4H20a2 2 0 0 1 2 2v10.344" />
        <path className="la-touchpad-off__fx-tl" d="M4 4h5.656" />
        <path className="la-touchpad-off__fx-mid" d="M14 14h5.656" />
        <path className="la-touchpad-off__fx-br" d="M22 16.344V18a2 2 0 0 1-2 2" />
        <path className="la-touchpad-off__fx-finger" strokeWidth={5} d="M6.8 9h10.4" />
        <g className="la-touchpad-off__gate">
          <path className="la-touchpad-off__slash" pathLength={1} d="m2 2 20 20" />
        </g>
      </g>
    </svg>
  )
}

export default TouchpadOffIcon
