import type { SVGProps } from 'react'

export interface LinkOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut loose: the slash pulls out, the chain is whole again and is pulled tight on its pin, twice, like link; it is
// straining on it when the slash comes down right through the pin and the two halves fly apart.
const css = `
.la-link-off { overflow: visible; }
.la-link-off .la-link-off__fx-whole, .la-link-off .la-link-off__fx-sparks { opacity: 0; }
.la-link-off:hover .la-link-off__up, .la-link-off.la-on .la-link-off__up { animation: la-link-off-up 1.15s both; }
.la-link-off:hover .la-link-off__low, .la-link-off.la-on .la-link-off__low { animation: la-link-off-low 1.15s both; }
.la-link-off:hover .la-link-off__cut, .la-link-off.la-on .la-link-off__cut { animation: la-link-off-cut 1.15s steps(1, end) both; }
.la-link-off:hover .la-link-off__fx-whole, .la-link-off.la-on .la-link-off__fx-whole { animation: la-link-off-fx-whole 1.15s steps(1, end) both; }
.la-link-off:hover .la-link-off__fx-whole-bar, .la-link-off.la-on .la-link-off__fx-whole-bar { animation: la-link-off-fx-whole-bar 1.15s both; }
.la-link-off:hover .la-link-off__slash, .la-link-off.la-on .la-link-off__slash { animation: la-link-off-slash 1.15s both; }
.la-link-off:hover .la-link-off__fx-sparks, .la-link-off.la-on .la-link-off__fx-sparks { animation: la-link-off-fx-sparks 1.15s steps(1, end) both; }
.la-link-off:hover .la-link-off__fx-sparks-a, .la-link-off.la-on .la-link-off__fx-sparks-a { animation: la-link-off-fx-sparks-a 1.15s both; }
.la-link-off:hover .la-link-off__fx-sparks-b, .la-link-off.la-on .la-link-off__fx-sparks-b { animation: la-link-off-fx-sparks-b 1.15s both; }
@keyframes la-link-off-up {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: translate(-0.8px, 0.8px); animation-timing-function: steps(1, end); }
  26.09% { transform: translate(-0.8px, 0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17% { transform: translate(1.5px, -1.5px); animation-timing-function: steps(1, end); }
  39.13% { transform: translate(1.5px, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.22% { transform: translate(0.3px, -0.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translate(1.8px, -1.8px); animation-timing-function: steps(1, end); }
  60% { transform: translate(1.8px, -1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.22% { transform: translate(3.2px, -3.2px); animation-timing-function: steps(1, end); }
  76.52% { transform: translate(3.2px, -3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@keyframes la-link-off-low {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: translate(0.8px, -0.8px); animation-timing-function: steps(1, end); }
  26.09% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17% { transform: translate(-1.5px, 1.5px); animation-timing-function: steps(1, end); }
  39.13% { transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.22% { transform: translate(-0.3px, 0.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { transform: translate(-1.8px, 1.8px); animation-timing-function: steps(1, end); }
  60% { transform: translate(-1.8px, 1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.22% { transform: translate(-3.2px, 3.2px); animation-timing-function: steps(1, end); }
  76.52% { transform: translate(-3.2px, 3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@keyframes la-link-off-cut {
  0% { opacity: 1; }
  9.57% { opacity: 0; }
  60%, 100% { opacity: 1; }
}
@keyframes la-link-off-fx-whole {
  0% { opacity: 0; }
  9.57% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@keyframes la-link-off-fx-whole-bar {
  0% { d: path("M9 15L15 9"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  9.57% { d: path("M9 15L15 9"); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.65% { d: path("M9 15L15 9"); stroke-width: 3.4px; animation-timing-function: steps(1, end); }
  26.09% { d: path("M9 15L15 9"); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17% { d: path("M7.7 16.3L16.3 7.7"); stroke-width: 3.2px; animation-timing-function: steps(1, end); }
  39.13% { d: path("M7.7 16.3L16.3 7.7"); stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.22% { d: path("M8.8 15.2L15.2 8.8"); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43%, 100% { d: path("M7.4 16.6L16.6 7.4"); stroke-width: 3.2px; }
}
@keyframes la-link-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.57% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  9.65% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  53.04% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-link-off-fx-sparks {
  0% { opacity: 0; }
  60% { opacity: 1; }
  74.78%, 100% { opacity: 0; }
}
@keyframes la-link-off-fx-sparks-a {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: translate(-1.6px, 1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.04%, 100% { transform: translate(1px, -1px); }
}
@keyframes la-link-off-fx-sparks-b {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: translate(1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.04%, 100% { transform: translate(-1px, 1px); }
}
@media (prefers-reduced-motion: reduce) { .la-link-off .la-link-off__up, .la-link-off .la-link-off__low, .la-link-off .la-link-off__cut, .la-link-off .la-link-off__fx-whole, .la-link-off .la-link-off__fx-whole-bar, .la-link-off .la-link-off__slash, .la-link-off .la-link-off__fx-sparks, .la-link-off .la-link-off__fx-sparks-a, .la-link-off .la-link-off__fx-sparks-b { animation: none !important; } }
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
      <g className="la-link-off__up">
        <g className="la-link-off__cut">
          <path d="M11.328 5.672 12.5 4.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5l-1.172 1.172" />
          <path d="M14.828 9.172 15 9" />
        </g>
        <path className="la-link-off__fx-whole" d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
      </g>
      <g className="la-link-off__low">
        <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
        <g className="la-link-off__cut">
          <path d="m9 15 3-3" />
        </g>
      </g>
      <g className="la-link-off__fx-whole">
        <path className="la-link-off__fx-whole-bar" d="m9 15 6-6" />
      </g>
      <path className="la-link-off__slash" pathLength={1} d="m2 2 20 20" />
      <g className="la-link-off__fx-sparks">
        <path className="la-link-off__fx-sparks-a" d="M10.2 7.2 9.6 4.6" />
        <path className="la-link-off__fx-sparks-a" d="M16.8 13.8l2.6.6" />
        <path className="la-link-off__fx-sparks-b" d="M7.2 10.2l-2.6-.6" />
        <path className="la-link-off__fx-sparks-b" d="M13.8 16.8l.6 2.6" />
      </g>
    </svg>
  )
}

export default LinkOffIcon
