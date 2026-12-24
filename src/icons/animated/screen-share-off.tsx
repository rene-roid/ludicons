import type { SVGProps } from 'react'

export interface ScreenShareOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut off: one stroke of the x pulls out and the other becomes the arrow. It is drawn back into the screen, a chart
// runs up to its tail, and it is let go and takes the line up and out through the corner, as in screen-share; then
// the second stroke strikes across it, the chart is gone at once, and the screen takes the blow.
const css = `
.la-screen-share-off .la-screen-share-off__fx-chart { opacity: 0; }
.la-screen-share-off .la-screen-share-off__fx-line { opacity: 0; }
.la-screen-share-off .la-screen-share-off__fx-head { opacity: 0; }
.la-screen-share-off:hover .la-screen-share-off__fx-chart, .la-screen-share-off.la-on .la-screen-share-off__fx-chart { animation: la-screen-share-off-chart 1.25s both, la-screen-share-off-chart-show 1.25s both; }
.la-screen-share-off:hover .la-screen-share-off__fx-head, .la-screen-share-off.la-on .la-screen-share-off__fx-head { animation: la-screen-share-off-pull 1.25s both, la-screen-share-off-head-show 1.25s both; }
.la-screen-share-off:hover .la-screen-share-off__fx-line, .la-screen-share-off.la-on .la-screen-share-off__fx-line { animation: la-screen-share-off-line 1.25s both, la-screen-share-off-line-show 1.25s both; }
.la-screen-share-off:hover .la-screen-share-off__shaft, .la-screen-share-off.la-on .la-screen-share-off__shaft { animation: la-screen-share-off-whole 1.25s both; }
.la-screen-share-off:hover .la-screen-share-off__slash, .la-screen-share-off.la-on .la-screen-share-off__slash { animation: la-screen-share-off-strike 1.25s both; }
.la-screen-share-off:hover .la-screen-share-off__gate, .la-screen-share-off.la-on .la-screen-share-off__gate { animation: la-screen-share-off-gate 1.25s both; }
.la-screen-share-off:hover .la-screen-share-off__set, .la-screen-share-off.la-on .la-screen-share-off__set { animation: la-screen-share-off-blow 1.25s both; }
@keyframes la-screen-share-off-chart {
  0% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  24.8% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  33.74% { stroke-dasharray: 6 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  42.4%, 100% { stroke-dasharray: 11.82 60; stroke-dashoffset: 0; }
}
@keyframes la-screen-share-off-chart-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.44% { opacity: 1; animation-timing-function: steps(1, end); }
  42.4%, 100% { opacity: 0; }
}
@keyframes la-screen-share-off-pull {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  10.4% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24% { transform: translate(-5px, 5px); animation-timing-function: linear; }
  44.8% { transform: translate(-5px, 5px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  54.4%, 100% { transform: none; }
}
@keyframes la-screen-share-off-line {
  0% { stroke-dasharray: 7.07 60; stroke-dashoffset: -17.48; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  10.4% { stroke-dasharray: 7.07 60; stroke-dashoffset: -17.48; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24% { stroke-dasharray: 5.66 60; stroke-dashoffset: -11.82; animation-timing-function: linear; }
  42.32% { stroke-dasharray: 5.66 60; stroke-dashoffset: -11.82; animation-timing-function: steps(1, end); }
  42.4% { stroke-dasharray: 17.48 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  44.8% { stroke-dasharray: 17.48 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  54.4%, 100% { stroke-dasharray: 24.55 60; stroke-dashoffset: 0; }
}
@keyframes la-screen-share-off-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; }
}
@keyframes la-screen-share-off-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@keyframes la-screen-share-off-head-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@keyframes la-screen-share-off-strike {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  10.4% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  67.2% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  73.6%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-screen-share-off-gate {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.8% { opacity: 0; animation-timing-function: steps(1, end); }
  68.8%, 100% { opacity: 1; }
}
@keyframes la-screen-share-off-blow {
  0% { transform: none; animation-timing-function: steps(1, end); }
  72.8% { transform: translate(-1px, 1px); animation-timing-function: steps(1, end); }
  81.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-screen-share-off .la-screen-share-off__fx-chart, .la-screen-share-off .la-screen-share-off__fx-head, .la-screen-share-off .la-screen-share-off__fx-line, .la-screen-share-off .la-screen-share-off__shaft, .la-screen-share-off .la-screen-share-off__slash, .la-screen-share-off .la-screen-share-off__gate, .la-screen-share-off .la-screen-share-off__set { animation: none !important; } }
`

export function ScreenShareOffIcon({ size = 24, animate, className, ...props }: ScreenShareOffIconProps) {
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
      className={`la-screen-share-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-screen-share-off__set">
        <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path className="la-screen-share-off__fx-chart" d="M5.6 13.4 8.6 8.2 13 12 22 3" />
        <path className="la-screen-share-off__fx-line" d="M5.6 13.4 8.6 8.2 13 12 22 3" />
        <path className="la-screen-share-off__fx-head" d="M17 3h5v5" />
        <path className="la-screen-share-off__shaft" d="m22 3-5 5" />
        <g className="la-screen-share-off__gate">
          <path className="la-screen-share-off__slash" pathLength={1} d="m17 3 5 5" />
        </g>
      </g>
    </svg>
  )
}

export default ScreenShareOffIcon
