import type { SVGProps } from 'react'

export interface RepeatOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop repeating: the slash pulls out and the track heals; the two arrows pull back and chase each other round it
// as in repeat, but half way the slash strikes right across them, stops them dead and knocks the cut-up track a
// pixel along with it.
const css = `
.la-repeat-off .la-repeat-off__turned { transform-box: view-box; transform-origin: 12px 12px; transform: rotate(180deg); }
.la-repeat-off .la-repeat-off__fx-run-a { transform-box: view-box; transform-origin: 0 0; offset-anchor: 21px 6px; offset-rotate: auto 0deg; }
.la-repeat-off .la-repeat-off__fx-run-b { transform-box: view-box; transform-origin: 0 0; offset-anchor: 3px 18px; offset-rotate: auto 180deg; }
.la-repeat-off .la-repeat-off__fx-heal, .la-repeat-off .la-repeat-off__fx-line, .la-repeat-off .la-repeat-off__fx-pull-a, .la-repeat-off .la-repeat-off__fx-pull-b, .la-repeat-off .la-repeat-off__fx-run-a, .la-repeat-off .la-repeat-off__fx-run-b { opacity: 0; }
.la-repeat-off .la-repeat-off__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-repeat-off:hover .la-repeat-off__knock, .la-repeat-off.la-on .la-repeat-off__knock { animation: la-repeat-off-knock 1.1s both; }
.la-repeat-off:hover .la-repeat-off__fit, .la-repeat-off.la-on .la-repeat-off__fit { animation: la-repeat-off-fit 1.1s both; }
.la-repeat-off:hover .la-repeat-off__real, .la-repeat-off.la-on .la-repeat-off__real { animation: la-repeat-off-real 1.1s both; }
.la-repeat-off:hover .la-repeat-off__fx-heal, .la-repeat-off.la-on .la-repeat-off__fx-heal { animation: la-repeat-off-heal 1.1s both; }
.la-repeat-off:hover .la-repeat-off__fx-line, .la-repeat-off.la-on .la-repeat-off__fx-line { animation: la-repeat-off-line 1.1s both; }
.la-repeat-off:hover .la-repeat-off__fx-pull-a, .la-repeat-off.la-on .la-repeat-off__fx-pull-a { animation: la-repeat-off-pull-a 1.1s both; }
.la-repeat-off:hover .la-repeat-off__fx-pull-b, .la-repeat-off.la-on .la-repeat-off__fx-pull-b { animation: la-repeat-off-pull-b 1.1s both; }
.la-repeat-off:hover .la-repeat-off__fx-run-a, .la-repeat-off.la-on .la-repeat-off__fx-run-a { animation: la-repeat-off-run-a 1.1s both; }
.la-repeat-off:hover .la-repeat-off__fx-run-b, .la-repeat-off.la-on .la-repeat-off__fx-run-b { animation: la-repeat-off-run-b 1.1s both; }
.la-repeat-off:hover .la-repeat-off__gate, .la-repeat-off.la-on .la-repeat-off__gate { animation: la-repeat-off-gate 1.1s both; }
.la-repeat-off:hover .la-repeat-off__slash, .la-repeat-off.la-on .la-repeat-off__slash { animation: la-repeat-off-slash 1.1s both; }
@keyframes la-repeat-off-knock {
  0%, 71% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  76% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-repeat-off-fit {
  0%, 10.91% { transform: none; stroke-width: 2; animation-timing-function: ease-in-out; }
  26.36%, 54.55% { transform: scale(.82); stroke-width: 2.4; animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-repeat-off-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.45% { opacity: 0; animation-timing-function: steps(1, end); }
  71.82%, 100% { opacity: 1; }
}
@keyframes la-repeat-off-heal {
  0% { opacity: 1; stroke-dasharray: 0 1 0 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { opacity: 1; stroke-dasharray: .5 0 .5 5; animation-timing-function: steps(1, end); }
  15.45% { opacity: 0; stroke-dasharray: .5 0 .5 5; animation-timing-function: steps(1, end); }
  71.82% { opacity: 1; stroke-dasharray: .5 0 .5 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 0 1 0 5; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: 0 1 0 5; }
}
@keyframes la-repeat-off-line {
  0% { opacity: 0; stroke-dasharray: 21.283px 200px; stroke-dashoffset: 0px; animation-timing-function: steps(1, end); }
  15.45% { opacity: 1; stroke-dasharray: 21.283px 200px; stroke-dashoffset: 0px; animation-timing-function: ease-in-out; }
  30% { opacity: 1; stroke-dasharray: 21.283px 200px; stroke-dashoffset: 5px; animation-timing-function: cubic-bezier(.5, 0, .7, .9); }
  71.82% { opacity: 1; stroke-dasharray: 21.283px 200px; stroke-dashoffset: -26.57px; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; stroke-dasharray: 21.283px 200px; stroke-dashoffset: 0px; }
}
@keyframes la-repeat-off-pull-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.45% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  30% { opacity: 1; transform: translateX(-5px); animation-timing-function: steps(1, end); }
  30.09%, 100% { opacity: 0; transform: none; }
}
@keyframes la-repeat-off-pull-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.45% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  30% { opacity: 1; transform: translateX(5px); animation-timing-function: steps(1, end); }
  30.09%, 100% { opacity: 0; transform: none; }
}
@keyframes la-repeat-off-run-a {
  0% { opacity: 0; offset-path: path('M10 6h7a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H3'); offset-distance: 15.97%; animation-timing-function: steps(1, end); }
  30% { opacity: 1; offset-path: path('M10 6h7a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H3'); offset-distance: 15.97%; animation-timing-function: cubic-bezier(.5, 0, .7, .9); }
  71.82% { opacity: 1; offset-path: path('M10 6h7a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H3'); offset-distance: 100%; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; offset-path: path('M10 6h7a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H3'); offset-distance: 100%; }
}
@keyframes la-repeat-off-run-b {
  0% { opacity: 0; offset-path: path('M14 18H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 15.97%; animation-timing-function: steps(1, end); }
  30% { opacity: 1; offset-path: path('M14 18H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 15.97%; animation-timing-function: cubic-bezier(.5, 0, .7, .9); }
  71.82% { opacity: 1; offset-path: path('M14 18H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 100%; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; offset-path: path('M14 18H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14'); offset-distance: 100%; }
}
@keyframes la-repeat-off-gate {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.64% { opacity: 0; animation-timing-function: steps(1, end); }
  64.09%, 100% { opacity: 1; }
}
@keyframes la-repeat-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14.09%, 64.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-repeat-off .la-repeat-off__knock, .la-repeat-off .la-repeat-off__fit, .la-repeat-off .la-repeat-off__real, .la-repeat-off .la-repeat-off__fx-heal, .la-repeat-off .la-repeat-off__fx-line, .la-repeat-off .la-repeat-off__fx-pull-a, .la-repeat-off .la-repeat-off__fx-pull-b, .la-repeat-off .la-repeat-off__fx-run-a, .la-repeat-off .la-repeat-off__fx-run-b, .la-repeat-off .la-repeat-off__gate, .la-repeat-off .la-repeat-off__slash { animation: none !important; } }
`

export function RepeatOffIcon({ size = 24, animate, className, ...props }: RepeatOffIconProps) {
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
      className={`la-repeat-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-repeat-off__knock">
        <g className="la-repeat-off__fit">
          <path className="la-repeat-off__real" d="M11.656 6H21l-4-4" />
          <path className="la-repeat-off__real" d="M17.898 17.898A4 4 0 0 1 17 18H3l4-4" />
          <path className="la-repeat-off__real" d="M21 13v1a4 4 0 0 1-.171 1.159" />
          <path className="la-repeat-off__real" d="m21 6-4 4" />
          <path className="la-repeat-off__real" d="M3 11v-1a4 4 0 0 1 3.102-3.898" />
          <path className="la-repeat-off__real" d="m7 22-4-4" />
          <path className="la-repeat-off__fx-heal" pathLength={1} d="M6.102 6.102A4 4 0 0 1 7 6h4.656" />
          <path className="la-repeat-off__fx-heal" pathLength={1} d="M20.829 15.159a4 4 0 0 1-2.931 2.739" />
          <path className="la-repeat-off__fx-line" d="M3 11v-1a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14" />
          <path className="la-repeat-off__fx-line la-repeat-off__turned" d="M3 11v-1a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h14" />
          <path className="la-repeat-off__fx-pull-a" d="m17 2 4 4-4 4" />
          <path className="la-repeat-off__fx-pull-b" d="m7 22-4-4 4-4" />
          <path className="la-repeat-off__fx-run-a" d="m17 2 4 4-4 4" />
          <path className="la-repeat-off__fx-run-b" d="m7 22-4-4 4-4" />
        </g>
        <g className="la-repeat-off__gate">
          <path className="la-repeat-off__slash" pathLength={1} d="m2 2 20 20" />
        </g>
      </g>
    </svg>
  )
}

export default RepeatOffIcon
