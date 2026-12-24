import type { SVGProps } from 'react'

export interface LinkHorizontalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut: the slash pulls out, the link is whole again and its halves slam together round a thick pin, like link; then the slash
// strikes through the middle, the pin is gone and the two halves are knocked apart.
const css = `
.la-link-horizontal-off .la-link-horizontal-off__fx-far, .la-link-horizontal-off .la-link-horizontal-off__fx-near, .la-link-horizontal-off .la-link-horizontal-off__fx-rod, .la-link-horizontal-off .la-link-horizontal-off__fx-pin { opacity: 0; }
.la-link-horizontal-off:hover .la-link-horizontal-off__far, .la-link-horizontal-off.la-on .la-link-horizontal-off__far { animation: la-link-horizontal-off-far 0.92s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__near, .la-link-horizontal-off.la-on .la-link-horizontal-off__near { animation: la-link-horizontal-off-near 0.92s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__slash, .la-link-horizontal-off.la-on .la-link-horizontal-off__slash { animation: la-link-horizontal-off-slash 0.92s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-far, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-far { animation: la-link-horizontal-off-far-2 0.92s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-near, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-near { animation: la-link-horizontal-off-near-2 0.92s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-rod, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-rod { animation: la-link-horizontal-off-rod 0.92s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-pin, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-pin { animation: la-link-horizontal-off-pin 0.92s both; }
@keyframes la-link-horizontal-off-far {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.13% { opacity: 1; transform: translate(-0.8px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94.565%, 100% { opacity: 1; transform: none; }
}
@keyframes la-link-horizontal-off-near {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.13% { opacity: 1; transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94.565%, 100% { opacity: 1; transform: none; }
}
@keyframes la-link-horizontal-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.478% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  18.587% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  57.609% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.478%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-link-horizontal-off-far-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.652% { opacity: 1; transform: translate(-0.48px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.696% { opacity: 1; transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  64.13%, 100% { opacity: 0; transform: none; }
}
@keyframes la-link-horizontal-off-near-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.783% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.652% { opacity: 1; transform: translate(0.48px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.696% { opacity: 1; transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  64.13%, 100% { opacity: 0; transform: none; }
}
@keyframes la-link-horizontal-off-rod {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.783% { opacity: 1; animation-timing-function: steps(1, end); }
  33.696%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-off-pin {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.696% { opacity: 1; animation-timing-function: steps(1, end); }
  64.13%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal-off .la-link-horizontal-off__far, .la-link-horizontal-off .la-link-horizontal-off__near, .la-link-horizontal-off .la-link-horizontal-off__slash, .la-link-horizontal-off .la-link-horizontal-off__fx-far, .la-link-horizontal-off .la-link-horizontal-off__fx-near, .la-link-horizontal-off .la-link-horizontal-off__fx-rod, .la-link-horizontal-off .la-link-horizontal-off__fx-pin { animation: none !important; } }
`

export function LinkHorizontalOffIcon({ size = 24, animate, className, ...props }: LinkHorizontalOffIconProps) {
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
      className={`la-link-horizontal-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-link-horizontal-off__far">
        <path d="M9 17H7A5 5 0 0 1 7 7" />
        <line x1="8" x2="12" y1="12" y2="12" />
      </g>
      <path className="la-link-horizontal-off__near" d="M15 7h2a5 5 0 0 1 4 8" />
      <path className="la-link-horizontal-off__fx-far" d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path className="la-link-horizontal-off__fx-near" d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <path className="la-link-horizontal-off__fx-rod" d="M8 12h8" />
      <path className="la-link-horizontal-off__fx-pin" strokeWidth={4.4} d="M9.4 12h5.2" />
      <line className="la-link-horizontal-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )
}

export default LinkHorizontalOffIcon
