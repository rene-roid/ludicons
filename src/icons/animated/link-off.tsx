import type { SVGProps } from 'react'

export interface LinkOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut: the slash pulls out, the link is whole again and its halves slam together round a thick pin, like link; then the slash
// strikes through the middle, the pin is gone and the two halves are knocked apart.
const css = `
.la-link-off .la-link-off__fx-near, .la-link-off .la-link-off__fx-far, .la-link-off .la-link-off__fx-rod, .la-link-off .la-link-off__fx-pin { opacity: 0; }
.la-link-off:hover .la-link-off__near, .la-link-off.la-on .la-link-off__near { animation: la-link-off-near 0.92s both; }
.la-link-off:hover .la-link-off__far, .la-link-off.la-on .la-link-off__far { animation: la-link-off-far 0.92s both; }
.la-link-off:hover .la-link-off__slash, .la-link-off.la-on .la-link-off__slash { animation: la-link-off-slash 0.92s both; }
.la-link-off:hover .la-link-off__fx-near, .la-link-off.la-on .la-link-off__fx-near { animation: la-link-off-near-2 0.92s both; }
.la-link-off:hover .la-link-off__fx-far, .la-link-off.la-on .la-link-off__fx-far { animation: la-link-off-far-2 0.92s both; }
.la-link-off:hover .la-link-off__fx-rod, .la-link-off.la-on .la-link-off__fx-rod { animation: la-link-off-rod 0.92s both; }
.la-link-off:hover .la-link-off__fx-pin, .la-link-off.la-on .la-link-off__fx-pin { animation: la-link-off-pin 0.92s both; }
@keyframes la-link-off-near {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.13% { opacity: 1; transform: translate(1.6px, -1.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94.565%, 100% { opacity: 1; transform: none; }
}
@keyframes la-link-off-far {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.13% { opacity: 1; transform: translate(-1.6px, 1.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94.565%, 100% { opacity: 1; transform: none; }
}
@keyframes la-link-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.478% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  18.587% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  57.609% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.478%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-link-off-near-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.652% { opacity: 1; transform: translate(0.96px, -0.96px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.696% { opacity: 1; transform: translate(-2.5px, 2.5px); animation-timing-function: steps(1, end); }
  64.13%, 100% { opacity: 0; transform: none; }
}
@keyframes la-link-off-far-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.652% { opacity: 1; transform: translate(-0.96px, 0.96px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.696% { opacity: 1; transform: translate(2.5px, -2.5px); animation-timing-function: steps(1, end); }
  64.13%, 100% { opacity: 0; transform: none; }
}
@keyframes la-link-off-rod {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.783% { opacity: 1; animation-timing-function: steps(1, end); }
  33.696%, 100% { opacity: 0; }
}
@keyframes la-link-off-pin {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.696% { opacity: 1; animation-timing-function: steps(1, end); }
  64.13%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-off .la-link-off__near, .la-link-off .la-link-off__far, .la-link-off .la-link-off__slash, .la-link-off .la-link-off__fx-near, .la-link-off .la-link-off__fx-far, .la-link-off .la-link-off__fx-rod, .la-link-off .la-link-off__fx-pin { animation: none !important; } }
`

export function LinkOffIcon({ size = 24, animate, className, ...props }: LinkOffIconProps) {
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
      className={`la-link-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-link-off__near">
        <path d="M11.328 5.672 12.5 4.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5l-1.172 1.172" />
        <path d="M14.828 9.172 15 9" />
      </g>
      <g className="la-link-off__far">
        <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
        <path d="m9 15 3-3" />
      </g>
      <path className="la-link-off__fx-near" d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
      <path className="la-link-off__fx-far" d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
      <path className="la-link-off__fx-rod" d="m9 15 6-6" />
      <path className="la-link-off__fx-pin" strokeWidth={4.4} d="M9.9 14.1l4.2-4.2" />
      <path className="la-link-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default LinkOffIcon
