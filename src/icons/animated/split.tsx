import { type SVGProps } from 'react'

export interface SplitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Like a log on a wedge: the two arrows close up into one thick one, a wedge drops in above it, the arrow backs off,
// charges and is split down the middle, and the two halves fly apart into their corners; then the wedge is pulled
// out.
const css = `
.la-split { overflow: visible; }
.la-split .la-split__fx-l, .la-split .la-split__fx-r, .la-split .la-split__fx-hl, .la-split .la-split__fx-hr, .la-split .la-split__fx-wedge { opacity: 0; }
.la-split:hover .la-split__whole, .la-split.la-on .la-split__whole { animation: la-split-whole 1.1s both; }
.la-split:hover .la-split__fx-l, .la-split.la-on .la-split__fx-l { animation: la-split-prop-l 1.1s both; }
.la-split:hover .la-split__fx-r, .la-split.la-on .la-split__fx-r { animation: la-split-prop-r 1.1s both; }
.la-split:hover .la-split__gap, .la-split.la-on .la-split__gap { animation: la-split-gap 1.1s both; }
.la-split:hover .la-split__fx-hl, .la-split.la-on .la-split__fx-hl { animation: la-split-prop-hl 1.1s both; }
.la-split:hover .la-split__fx-hr, .la-split.la-on .la-split__fx-hr { animation: la-split-prop-hr 1.1s both; }
.la-split:hover .la-split__fx-wedge, .la-split.la-on .la-split__fx-wedge { animation: la-split-prop-wedge 1.1s both; }
@keyframes la-split-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  94.55% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-split-prop-l {
  0% { opacity: 0; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 11.54 11.04 10.84 10.34L3 3"); animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 11.54 11.04 10.84 10.34L3 3"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91% { opacity: 1; stroke-width: 2.4; d: path("M12 22L12 16C12 14 12 12.4 11.3 11.7L12 8.4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.82% { opacity: 1; stroke-width: 2.8; d: path("M12 22L12 16C12 14 12 12.4 11.3 11.7L12 11.4"); animation-timing-function: linear; }
  40.91% { opacity: 1; stroke-width: 2.8; d: path("M12 22L12 16C12 14 12 12.4 11.3 11.7L12 11.4"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.18% { opacity: 1; stroke-width: 2.6; d: path("M12 22L12 16C12 14 12 12.4 11.3 11.7L12 8.4"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.45% { opacity: 1; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 11.54 11.04 10.84 10.34L3 3"); animation-timing-function: steps(1, end); }
  94.55%, 100% { opacity: 0; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 11.54 11.04 10.84 10.34L3 3"); }
}
@keyframes la-split-prop-r {
  0% { opacity: 0; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 12.46 11.04 13.16 10.34L21 3"); animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 12.46 11.04 13.16 10.34L21 3"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91% { opacity: 1; stroke-width: 2.4; d: path("M12 22L12 16C12 14 12 12.4 12.7 11.7L12 8.4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.82% { opacity: 1; stroke-width: 2.8; d: path("M12 22L12 16C12 14 12 12.4 12.7 11.7L12 11.4"); animation-timing-function: linear; }
  40.91% { opacity: 1; stroke-width: 2.8; d: path("M12 22L12 16C12 14 12 12.4 12.7 11.7L12 11.4"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.18% { opacity: 1; stroke-width: 2.6; d: path("M12 22L12 16C12 14 12 12.4 12.7 11.7L12 8.4"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.45% { opacity: 1; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 12.46 11.04 13.16 10.34L21 3"); animation-timing-function: steps(1, end); }
  94.55%, 100% { opacity: 0; stroke-width: 2; d: path("M12 22L12 13.7C12 12.64 12.46 11.04 13.16 10.34L21 3"); }
}
@keyframes la-split-gap {
  0% { stroke-dashoffset: -0.62; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.91% { stroke-dashoffset: 0; animation-timing-function: linear; }
  80% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.64% { stroke-dashoffset: -0.62; animation-timing-function: steps(1, end); }
  95%, 100% { stroke-dashoffset: 0; }
}
@keyframes la-split-prop-hl {
  0% { opacity: 0; stroke-width: 2; d: path("M8 3L3 3L3 8"); animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; stroke-width: 2; d: path("M8 3L3 3L3 8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91% { opacity: 1; stroke-width: 2.4; d: path("M12 8.4L12 8.4L7 13.4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.82% { opacity: 1; stroke-width: 2.8; d: path("M12 11.4L12 11.4L7 16.4"); animation-timing-function: linear; }
  40.91% { opacity: 1; stroke-width: 2.8; d: path("M12 11.4L12 11.4L7 16.4"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.18% { opacity: 1; stroke-width: 2.6; d: path("M12 8.4L12 8.4L7 13.4"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.45% { opacity: 1; stroke-width: 2; d: path("M8 3L3 3L3 8"); animation-timing-function: steps(1, end); }
  94.55%, 100% { opacity: 0; stroke-width: 2; d: path("M8 3L3 3L3 8"); }
}
@keyframes la-split-prop-hr {
  0% { opacity: 0; stroke-width: 2; d: path("M16 3L21 3L21 8"); animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; stroke-width: 2; d: path("M16 3L21 3L21 8"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91% { opacity: 1; stroke-width: 2.4; d: path("M12 8.4L12 8.4L17 13.4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.82% { opacity: 1; stroke-width: 2.8; d: path("M12 11.4L12 11.4L17 16.4"); animation-timing-function: linear; }
  40.91% { opacity: 1; stroke-width: 2.8; d: path("M12 11.4L12 11.4L17 16.4"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.18% { opacity: 1; stroke-width: 2.6; d: path("M12 8.4L12 8.4L17 13.4"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.45% { opacity: 1; stroke-width: 2; d: path("M16 3L21 3L21 8"); animation-timing-function: steps(1, end); }
  94.55%, 100% { opacity: 0; stroke-width: 2; d: path("M16 3L21 3L21 8"); }
}
@keyframes la-split-prop-wedge {
  0% { opacity: 0; transform: translateY(-6px); animation-timing-function: steps(1, end); }
  16.36% { opacity: 1; transform: translateY(-6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.09% { opacity: 1; transform: translateY(-0.6px); animation-timing-function: linear; }
  47.73% { opacity: 1; transform: translateY(-0.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.73% { opacity: 1; transform: translateY(0.6px); animation-timing-function: linear; }
  78.18% { opacity: 1; transform: translateY(0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.82% { opacity: 1; transform: translateY(-6px); animation-timing-function: steps(1, end); }
  91.91%, 100% { opacity: 0; transform: translateY(-6px); }
}
@media (prefers-reduced-motion: reduce) { .la-split .la-split__whole, .la-split .la-split__fx-l, .la-split .la-split__fx-r, .la-split .la-split__gap, .la-split .la-split__fx-hl, .la-split .la-split__fx-hr, .la-split .la-split__fx-wedge { animation: none !important; } }
`

export function SplitIcon({ size = 24, animate, className, ...props }: SplitIconProps) {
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
      className={`la-split${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-split__whole">
        <path d="M16 3h5v5" />
        <path d="M8 3H3v5" />
        <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
        <path d="m15 9 6-6" />
      </g>
      <path className="la-split__fx-l" d="M12 22L12 13.7C12 12.64 11.54 11.04 10.84 10.34L3 3" />
      <g className="la-split__gap" strokeDasharray="1.05 3">
        <path className="la-split__fx-r" pathLength={1} d="M12 22L12 13.7C12 12.64 12.46 11.04 13.16 10.34L21 3" />
      </g>
      <path className="la-split__fx-hl" d="M8 3L3 3L3 8" />
      <path className="la-split__fx-hr" d="M16 3L21 3L21 8" />
      <path className="la-split__fx-wedge" fill="currentColor" strokeWidth={1} d="M9.9-1h4.2L12 7.2z" />
    </svg>
  )
}

export default SplitIcon
