import type { SVGProps } from 'react'

export interface MouseOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off mid-scroll: the slash pulls back up into its corner and the mouse heals whole; the wheel is flicked
// and rolls down the mouse like the plain mouse icon, until the slash strikes down again, cutting the outline open as
// it passes, stopping the wheel dead and knocking the mouse a pixel.
const css = `
.la-mouse-off .la-mouse-off__fx-tl, .la-mouse-off .la-mouse-off__fx-br, .la-mouse-off .la-mouse-off__fx-roll { opacity: 0; }
.la-mouse-off:hover .la-mouse-off__sign, .la-mouse-off.la-on .la-mouse-off__sign { animation: la-mouse-off-jolt 1.15s steps(1, end) both; }
.la-mouse-off:hover .la-mouse-off__slash, .la-mouse-off.la-on .la-mouse-off__slash { animation: la-mouse-off-slash 1.15s both; }
.la-mouse-off:hover .la-mouse-off__gate, .la-mouse-off.la-on .la-mouse-off__gate { animation: la-mouse-off-gate 1.15s steps(1, end) both; }
.la-mouse-off:hover .la-mouse-off__fx-br, .la-mouse-off.la-on .la-mouse-off__fx-br { animation: la-mouse-off-br 1.15s steps(1, end) both; }
.la-mouse-off:hover .la-mouse-off__fx-tl, .la-mouse-off.la-on .la-mouse-off__fx-tl { animation: la-mouse-off-tl 1.15s steps(1, end) both; }
.la-mouse-off:hover .la-mouse-off__fx-roll, .la-mouse-off.la-on .la-mouse-off__fx-roll { animation: la-mouse-off-roll-show 1.15s steps(1, end) both, la-mouse-off-roll 1.15s both; }
@keyframes la-mouse-off-jolt {
  0% { transform: none; }
  70% { transform: translate(1px, 1px); }
  80%, 100% { transform: none; }
}
@keyframes la-mouse-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  13%, 61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-off-gate {
  0% { opacity: 1; }
  12.6% { opacity: 0; }
  63%, 100% { opacity: 1; }
}
@keyframes la-mouse-off-br {
  0% { opacity: 0; }
  7.7% { opacity: 1; }
  69.8%, 100% { opacity: 0; }
}
@keyframes la-mouse-off-tl {
  0% { opacity: 0; }
  12.4% { opacity: 1; }
  66.8%, 100% { opacity: 0; }
}
@keyframes la-mouse-off-roll-show {
  0% { opacity: 0; }
  11.6% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-mouse-off-roll {
  0%, 10% { stroke-dasharray: 4 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .5, 1); }
  60%, 100% { stroke-dasharray: 4 9; stroke-dashoffset: -26; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-off .la-mouse-off__sign, .la-mouse-off .la-mouse-off__slash, .la-mouse-off .la-mouse-off__gate, .la-mouse-off .la-mouse-off__fx-br, .la-mouse-off .la-mouse-off__fx-tl, .la-mouse-off .la-mouse-off__fx-roll { animation: none !important; } }
`

export function MouseOffIcon({ size = 24, animate, className, ...props }: MouseOffIconProps) {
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
      className={`la-mouse-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-off__sign">
        <path d="M12 6v.343" />
        <path d="M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218" />
        <path d="M19 13.343V9A7 7 0 0 0 8.56 2.902" />
        <path className="la-mouse-off__fx-tl" d="M5.782 5.782A7 7 0 0 1 8.56 2.902" />
        <path className="la-mouse-off__fx-br" d="M19 13.343V15A7 7 0 0 1 18.218 18.218" />
        <path className="la-mouse-off__fx-roll" d="M12 6v12" />
        <g className="la-mouse-off__gate">
          <path className="la-mouse-off__slash" pathLength={1} d="M22 22 2 2" />
        </g>
      </g>
    </svg>
  )
}

export default MouseOffIcon
