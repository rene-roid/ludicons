import { type SVGProps } from 'react'

export interface TrashOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not for the bin: the slash pulls out, the can closes up whole and its lid lifts on the hinge as in trash; then the
// slash strikes through it again, the lid drops shut with the blow, and the lines part on both sides of the cut.
const css = `
.la-trash-off { overflow: visible; }
.la-trash-off .la-trash-off__lid { transform-box: view-box; transform-origin: 21px 6px; }
.la-trash-off .la-trash-off__fx-gap-1, .la-trash-off .la-trash-off__fx-gap-2, .la-trash-off .la-trash-off__fx-gap-3, .la-trash-off .la-trash-off__fx-gap-4 { opacity: 0; }
.la-trash-off:hover .la-trash-off__slash, .la-trash-off.la-on .la-trash-off__slash { animation: la-trash-off-slash 1s both; }
.la-trash-off:hover .la-trash-off__lid, .la-trash-off.la-on .la-trash-off__lid { animation: la-trash-off-lid 1s both; }
.la-trash-off:hover .la-trash-off__fx-gap-1, .la-trash-off.la-on .la-trash-off__fx-gap-1 { animation: la-trash-off-gap-1 1s both; }
.la-trash-off:hover .la-trash-off__fx-gap-2, .la-trash-off.la-on .la-trash-off__fx-gap-2 { animation: la-trash-off-gap-2 1s both; }
.la-trash-off:hover .la-trash-off__fx-gap-3, .la-trash-off.la-on .la-trash-off__fx-gap-3 { animation: la-trash-off-gap-3 1s both; }
.la-trash-off:hover .la-trash-off__fx-gap-4, .la-trash-off.la-on .la-trash-off__fx-gap-4 { animation: la-trash-off-gap-4 1s both; }
.la-trash-off:hover .la-trash-off__jolt, .la-trash-off.la-on .la-trash-off__jolt { animation: la-trash-off-jolt 1s both; }
@keyframes la-trash-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-trash-off-lid {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34%, 46% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  57.5%, 100% { transform: none; }
}
@keyframes la-trash-off-gap-1 {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  9% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 48% { opacity: 1; stroke-dasharray: 1.05 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  60.1%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-trash-off-gap-2 {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  7% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 50% { opacity: 1; stroke-dasharray: 1.05 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  62.1%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-trash-off-gap-3 {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 53% { opacity: 1; stroke-dasharray: 1.05 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  65.1%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-trash-off-gap-4 {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13%, 56% { opacity: 1; stroke-dasharray: 1.05 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-trash-off-jolt {
  0%, 59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: translate(0.9px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-trash-off .la-trash-off__slash, .la-trash-off .la-trash-off__lid, .la-trash-off .la-trash-off__fx-gap-1, .la-trash-off .la-trash-off__fx-gap-2, .la-trash-off .la-trash-off__fx-gap-3, .la-trash-off .la-trash-off__fx-gap-4, .la-trash-off .la-trash-off__jolt { animation: none !important; } }
`

export function TrashOffIcon({ size = 24, animate, className, ...props }: TrashOffIconProps) {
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
      className={`la-trash-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-trash-off__jolt">
        <path d="M10 11v6" />
        <path d="M14 17v-3" />
        <path d="M19 6v7.344" />
        <path d="M5 6v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1" />
        <path className="la-trash-off__fx-gap-3" pathLength={1} d="M14 14v-3" />
        <path className="la-trash-off__fx-gap-4" pathLength={1} d="M19 19v-5.656" />
        <g className="la-trash-off__lid">
          <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-1.576.768" />
          <path d="M21 6h-9.344" />
          <path d="M3 6h3" />
          <path className="la-trash-off__fx-gap-1" pathLength={1} d="M8.424 2.768A2 2 0 0 0 8 4v2" />
          <path className="la-trash-off__fx-gap-2" pathLength={1} d="M11.656 6H6" />
        </g>
        <path className="la-trash-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default TrashOffIcon
