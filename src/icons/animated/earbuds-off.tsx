import type { SVGProps } from 'react'

export interface EarbudsOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The music is cut: the slash pulls out and the pair heals, the left bud plays, solid, with waves out of its tip, then
// both do, and at their loudest the slash strikes through and there is silence.
const css = `
.la-earbuds-off { overflow: visible; }
.la-earbuds-off .la-earbuds-off__fx-whole, .la-earbuds-off .la-earbuds-off__fx-bud-l, .la-earbuds-off .la-earbuds-off__fx-bud-r, .la-earbuds-off .la-earbuds-off__fx-near-l, .la-earbuds-off .la-earbuds-off__fx-far-l, .la-earbuds-off .la-earbuds-off__fx-near-r, .la-earbuds-off .la-earbuds-off__fx-far-r { opacity: 0; }
.la-earbuds-off:hover .la-earbuds-off__all, .la-earbuds-off.la-on .la-earbuds-off__all { animation: la-earbuds-off-all 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__slash, .la-earbuds-off.la-on .la-earbuds-off__slash { animation: la-earbuds-off-slash 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__cut, .la-earbuds-off.la-on .la-earbuds-off__cut { animation: la-earbuds-off-cut 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-whole, .la-earbuds-off.la-on .la-earbuds-off__fx-whole { animation: la-earbuds-off-whole 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-bud-l, .la-earbuds-off.la-on .la-earbuds-off__fx-bud-l { animation: la-earbuds-off-bud-l 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-bud-r, .la-earbuds-off.la-on .la-earbuds-off__fx-bud-r { animation: la-earbuds-off-bud-r 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-near-l, .la-earbuds-off.la-on .la-earbuds-off__fx-near-l { animation: la-earbuds-off-near-l 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-far-l, .la-earbuds-off.la-on .la-earbuds-off__fx-far-l { animation: la-earbuds-off-far-l 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-near-r, .la-earbuds-off.la-on .la-earbuds-off__fx-near-r { animation: la-earbuds-off-near-r 1.15s both; }
.la-earbuds-off:hover .la-earbuds-off__fx-far-r, .la-earbuds-off.la-on .la-earbuds-off__fx-far-r { animation: la-earbuds-off-far-r 1.15s both; }
@keyframes la-earbuds-off-all {
  0%, 60.5% { transform: none; animation-timing-function: steps(1, end); }
  62%, 69% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-earbuds-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  62%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-earbuds-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  60.5%, 100% { opacity: 1; }
}
@keyframes la-earbuds-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  60.5%, 100% { opacity: 0; }
}
@keyframes la-earbuds-off-bud-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 1; animation-timing-function: steps(1, end); }
  60.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-off-bud-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 1; animation-timing-function: steps(1, end); }
  60.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-off-near-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  49% { opacity: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; animation-timing-function: steps(1, end); }
  60.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-off-far-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-off-near-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  49% { opacity: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; animation-timing-function: steps(1, end); }
  60.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-off-far-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-earbuds-off .la-earbuds-off__all, .la-earbuds-off .la-earbuds-off__slash, .la-earbuds-off .la-earbuds-off__cut, .la-earbuds-off .la-earbuds-off__fx-whole, .la-earbuds-off .la-earbuds-off__fx-bud-l, .la-earbuds-off .la-earbuds-off__fx-bud-r, .la-earbuds-off .la-earbuds-off__fx-near-l, .la-earbuds-off .la-earbuds-off__fx-far-l, .la-earbuds-off .la-earbuds-off__fx-near-r, .la-earbuds-off .la-earbuds-off__fx-far-r { animation: none !important; } }
`

export function EarbudsOffIcon({ size = 24, animate, className, ...props }: EarbudsOffIconProps) {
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
      className={`la-earbuds-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-earbuds-off__all">
        <g className="la-earbuds-off__cut">
          <path d="M10 10v9a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661 5 5 0 0 1 1.359-1.084" />
          <path d="M14 14v5a2 2 90 0 0 4 0v-1" />
          <path d="M18 12.343V11a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3a4 4 90 0 0-4 4v1.343" />
        </g>
        {/* the uncut pair, filled in while it plays, shown only while the slash is away */}
        <path className="la-earbuds-off__fx-whole" d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" />
        <path className="la-earbuds-off__fx-whole" d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" />
        <path className="la-earbuds-off__fx-bud-l" fill="currentColor" d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" />
        <path className="la-earbuds-off__fx-bud-r" fill="currentColor" d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" />
        <path className="la-earbuds-off__fx-near-l" d="M-.9 4.2a5 5 0 0 0 0 5.6" />
        <path className="la-earbuds-off__fx-far-l" d="M-3.9 2.6a8 8 0 0 0 0 8.8" />
        <path className="la-earbuds-off__fx-near-r" d="M24.9 4.2a5 5 0 0 1 0 5.6" />
        <path className="la-earbuds-off__fx-far-r" d="M27.9 2.6a8 8 0 0 1 0 8.8" />
        <path className="la-earbuds-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default EarbudsOffIcon
