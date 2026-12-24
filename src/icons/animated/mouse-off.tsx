import type { SVGProps } from 'react'

export interface MouseOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls back into its corner and the mouse heals, its wheel is rolled down through the
// body as in mouse and the next turn sets off; then the slash strikes and it stops dead.
const css = `
.la-mouse-off .la-mouse-off__fx-one, .la-mouse-off .la-mouse-off__fx-two, .la-mouse-off .la-mouse-off__fx-top, .la-mouse-off .la-mouse-off__fx-side { opacity: 0; }
.la-mouse-off:hover .la-mouse-off__mouse, .la-mouse-off.la-on .la-mouse-off__mouse { animation: la-mouse-off-thud 1s both; }
.la-mouse-off:hover .la-mouse-off__slash, .la-mouse-off.la-on .la-mouse-off__slash { animation: la-mouse-off-slash 1s both; }
.la-mouse-off:hover .la-mouse-off__stub, .la-mouse-off.la-on .la-mouse-off__stub { animation: la-mouse-off-stub 1s both; }
.la-mouse-off:hover .la-mouse-off__fx-side, .la-mouse-off.la-on .la-mouse-off__fx-side { animation: la-mouse-off-side 1s both; }
.la-mouse-off:hover .la-mouse-off__fx-top, .la-mouse-off.la-on .la-mouse-off__fx-top { animation: la-mouse-off-top 1s both; }
.la-mouse-off:hover .la-mouse-off__fx-one, .la-mouse-off.la-on .la-mouse-off__fx-one { animation: la-mouse-off-one 1s both; }
.la-mouse-off:hover .la-mouse-off__fx-two, .la-mouse-off.la-on .la-mouse-off__fx-two { animation: la-mouse-off-two 1s both; }
@keyframes la-mouse-off-thud {
  0% { transform: none; animation-timing-function: linear; }
  63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mouse-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-off-stub {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 1; }
}
@keyframes la-mouse-off-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  56.5%, 100% { opacity: 0; }
}
@keyframes la-mouse-off-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mouse-off-one {
  0% { opacity: 0; stroke-width: 2px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-width: 2px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21% { opacity: 1; stroke-width: 4px; stroke-dasharray: 5 40; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.45, .1, .6, 1); }
  39% { opacity: 1; stroke-width: 4px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.6; animation-timing-function: steps(1, end); }
  39.1%, 100% { opacity: 0; stroke-width: 4px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.6; }
}
@keyframes la-mouse-off-two {
  0% { opacity: 0; stroke-width: 3px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  39.5% { opacity: 1; stroke-width: 3px; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.5% { opacity: 1; stroke-width: 3px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: linear; }
  49.6% { opacity: 1; stroke-width: 3px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.9% { opacity: 1; stroke-width: 4px; stroke-dasharray: 5 40; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; stroke-width: 4px; stroke-dasharray: 5 40; stroke-dashoffset: -3; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-off .la-mouse-off__mouse, .la-mouse-off .la-mouse-off__slash, .la-mouse-off .la-mouse-off__stub, .la-mouse-off .la-mouse-off__fx-side, .la-mouse-off .la-mouse-off__fx-top, .la-mouse-off .la-mouse-off__fx-one, .la-mouse-off .la-mouse-off__fx-two { animation: none !important; } }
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
      <g className="la-mouse-off__mouse">
        <path className="la-mouse-off__stub" d="M12 6v.343" />
        <path d="M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218" />
        <path d="M19 13.343V9A7 7 0 0 0 8.56 2.902" />
        <path className="la-mouse-off__fx-top" d="M5.782 5.782A7 7 0 0 1 8.56 2.902" />
        <path className="la-mouse-off__fx-side" d="M18.218 18.218A7 7 0 0 0 19 15v-1.657" />
        <path className="la-mouse-off__fx-one" d="M12 6v12" />
        <path className="la-mouse-off__fx-two" d="M12 6v12" />
        <path className="la-mouse-off__slash" pathLength={1} d="M22 22 2 2" />
      </g>
    </svg>
  )
}

export default MouseOffIcon
