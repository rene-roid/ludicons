import { type SVGProps } from 'react'

export interface MouseOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash draws back and the mouse is whole, its wheel grows to its length and is rolled down as
// in mouse; then the slash comes down and the wheel is cut back to a stub. The gaps have their own fillers, which
// grow out of the lines that are really there.
const css = `
.la-mouse-off .la-mouse-off__fx-gap-1, .la-mouse-off .la-mouse-off__fx-gap-2, .la-mouse-off .la-mouse-off__fx-roll { opacity: 0; }
.la-mouse-off:hover .la-mouse-off__slash, .la-mouse-off.la-on .la-mouse-off__slash { animation: la-mouse-off-slash 1s both; }
.la-mouse-off:hover .la-mouse-off__fx-gap-1, .la-mouse-off.la-on .la-mouse-off__fx-gap-1 { animation: la-mouse-off-gap-1 1s both; }
.la-mouse-off:hover .la-mouse-off__fx-gap-2, .la-mouse-off.la-on .la-mouse-off__fx-gap-2 { animation: la-mouse-off-gap-2 1s both; }
.la-mouse-off:hover .la-mouse-off__stub, .la-mouse-off.la-on .la-mouse-off__stub { animation: la-mouse-off-stub 1s both; }
.la-mouse-off:hover .la-mouse-off__fx-roll, .la-mouse-off.la-on .la-mouse-off__fx-roll { animation: la-mouse-off-roll 1s both; }
@keyframes la-mouse-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: steps(1, end); }
  62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  84%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-off-gap-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-mouse-off-gap-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-mouse-off-stub {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  23% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  50.1%, 100% { opacity: 1; }
}
@keyframes la-mouse-off-roll {
  0% { opacity: 0; stroke-width: 2px; stroke-dasharray: 0.343 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; stroke-width: 2px; stroke-dasharray: 0.343 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { opacity: 1; stroke-width: 2px; stroke-dasharray: 4 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 4 40; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  47% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 3 40; stroke-dashoffset: -9; animation-timing-function: linear; }
  54% { opacity: 1; stroke-width: 0px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.8; animation-timing-function: steps(1, end); }
  54.1%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 0.01 40; stroke-dashoffset: -11.8; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-off .la-mouse-off__slash, .la-mouse-off .la-mouse-off__fx-gap-1, .la-mouse-off .la-mouse-off__fx-gap-2, .la-mouse-off .la-mouse-off__stub, .la-mouse-off .la-mouse-off__fx-roll { animation: none !important; } }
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
      <path className="la-mouse-off__stub" d="M12 6v.343" />
      <path d="M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218" />
      <path d="M19 13.343V9A7 7 0 0 0 8.56 2.902" />
      <path className="la-mouse-off__fx-gap-1" pathLength={1} d="M5.782 5.782A7 7 0 0 1 8.56 2.902" />
      <path className="la-mouse-off__fx-gap-2" pathLength={1} d="M18.218 18.218A7 7 0 0 0 19 15v-1.657" />
      <path className="la-mouse-off__fx-roll" d="M12 6v12" />
      <path className="la-mouse-off__slash" pathLength={1} d="M22 22 2 2" />
    </svg>
  )
}

export default MouseOffIcon
