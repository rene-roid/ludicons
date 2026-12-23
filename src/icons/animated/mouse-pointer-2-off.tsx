import type { SVGProps } from 'react'

export interface MousePointer2OffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls back into the top corner and the pointer heals whole; it swings round to aim at that corner like
// mouse-pointer-2, but the slash strikes: the pointer is knocked back to where it was and cut through before it can
// click. While it is whole a stand-in of the full pointer does the turning.
const css = `
.la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-whole { transform-box: view-box; transform-origin: 10.7px 10.7px; opacity: 0; }
.la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-low { opacity: 0; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__sign, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__sign { animation: la-mouse-pointer-2-off-jolt 1.15s steps(1, end) both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__cut, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__cut { animation: la-mouse-pointer-2-off-cut 1.15s steps(1, end) both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__fx-low, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__fx-low { animation: la-mouse-pointer-2-off-low 1.15s steps(1, end) both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__fx-whole, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__fx-whole { animation: la-mouse-pointer-2-off-whole 1.15s steps(1, end) both, la-mouse-pointer-2-off-aim 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__slash, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__slash { animation: la-mouse-pointer-2-off-slash 1.15s both; }
.la-mouse-pointer-2-off:hover .la-mouse-pointer-2-off__gate, .la-mouse-pointer-2-off.la-on .la-mouse-pointer-2-off__gate { animation: la-mouse-pointer-2-off-gate 1.15s steps(1, end) both; }
@keyframes la-mouse-pointer-2-off-jolt {
  0% { transform: none; }
  70% { transform: translate(-1px, 1px); }
  80%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-2-off-cut {
  0% { opacity: 1; }
  12% { opacity: 0; }
  67.6%, 100% { opacity: 1; }
}
@keyframes la-mouse-pointer-2-off-low {
  0% { opacity: 0; }
  9% { opacity: 1; }
  12% { opacity: 0; }
  67.6% { opacity: 1; }
  69.5%, 100% { opacity: 0; }
}
@keyframes la-mouse-pointer-2-off-whole {
  0% { opacity: 0; }
  12% { opacity: 1; }
  67.6%, 100% { opacity: 0; }
}
@keyframes la-mouse-pointer-2-off-aim {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 51% { transform: translate(1.3px, 1.3px) rotate(90deg) scale(.95); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  63%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-2-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  13%, 61% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-pointer-2-off-gate {
  0% { opacity: 1; }
  12.6% { opacity: 0; }
  63%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-2-off .la-mouse-pointer-2-off__sign, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__cut, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-low, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__fx-whole, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__slash, .la-mouse-pointer-2-off .la-mouse-pointer-2-off__gate { animation: none !important; } }
`

export function MousePointer2OffIcon({ size = 24, animate, className, ...props }: MousePointer2OffIconProps) {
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
      className={`la-mouse-pointer-2-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-pointer-2-off__sign">
        <g className="la-mouse-pointer-2-off__cut">
          <path d="M12.1 6.25 4.38 3.07a1 1 0 0 0-1.3 1.31l3.17 7.71" />
          <path d="m7.9 16.1 2.17 5.28a1 1 0 0 0 1.87-.04l2.03-5.58a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8L16.1 7.9" />
        </g>
        <path className="la-mouse-pointer-2-off__fx-low" d="M6.25 12.09 7.9 16.1" />
        <path className="la-mouse-pointer-2-off__fx-whole" d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
        <g className="la-mouse-pointer-2-off__gate">
          <path className="la-mouse-pointer-2-off__slash" pathLength={1} d="M22 2 2 22" />
        </g>
      </g>
    </svg>
  )
}

export default MousePointer2OffIcon
