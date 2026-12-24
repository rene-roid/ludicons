import type { SVGProps } from 'react'

export interface RulerDimensionLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The inchworm: the dimension line lets go of its ends, shrinks and turns into a little worm that lands on the ruler, and it measures it the way they do,
// hunching up and stretching out, inch by inch, and every mark it has passed is struck into the ruler; at the far end it stretches out into the line again.
// The worm is the dimension line itself, drawn as one curve all the time.
const css = `
.la-ruler-dimension-line .la-ruler-dimension-line__fx-worm { opacity: 0; }
.la-ruler-dimension-line .la-ruler-dimension-line__ends { transform-box: view-box; transform-origin: 12px 6px; }
.la-ruler-dimension-line .la-ruler-dimension-line__fx-head { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__line, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__line { animation: la-ruler-dimension-line-line 1.4s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__fx-worm, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__fx-worm { animation: la-ruler-dimension-line-worm 1.4s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__ends, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__ends { animation: la-ruler-dimension-line-ends 1.4s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__fx-head, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__fx-head { animation: la-ruler-dimension-line-head 1.4s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__mark-0, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__mark-0 { animation: la-ruler-dimension-line-mark-0 1.4s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__mark-1, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__mark-1 { animation: la-ruler-dimension-line-mark-1 1.4s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__mark-2, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__mark-2 { animation: la-ruler-dimension-line-mark-2 1.4s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__mark-3, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__mark-3 { animation: la-ruler-dimension-line-mark-3 1.4s both; }
@keyframes la-ruler-dimension-line-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  89.29%, 100% { opacity: 1; }
}
@keyframes la-ruler-dimension-line-worm {
  0% { opacity: 0; d: path('M2 6C8.7 6 15.3 6 22 6'); animation-timing-function: steps(1, end); }
  0.07%, 4.29% { opacity: 1; d: path('M2 6C8.7 6 15.3 6 22 6'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.43% { opacity: 1; d: path('M2 8.8C4.7 8.8 7.3 8.8 10 8.8'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.64% { opacity: 1; d: path('M5.3 8.8C5.8 2.2 9.5 2.2 10 8.8'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.86% { opacity: 1; d: path('M5.3 8.8C8 8.8 10.7 8.8 13.3 8.8'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.07% { opacity: 1; d: path('M8.7 8.8C9.2 2.2 12.8 2.2 13.3 8.8'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.29% { opacity: 1; d: path('M8.7 8.8C11.3 8.8 14 8.8 16.7 8.8'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { opacity: 1; d: path('M12 8.8C12.5 2.2 16.2 2.2 16.7 8.8'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.71%, 75% { opacity: 1; d: path('M12 8.8C14.7 8.8 17.4 8.8 20 8.8'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.29% { opacity: 1; d: path('M2 6C8.7 6 15.3 6 22 6'); animation-timing-function: steps(1, end); }
  89.36%, 100% { opacity: 0; d: path('M2 6C8.7 6 15.3 6 22 6'); }
}
@keyframes la-ruler-dimension-line-ends {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5.71% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  5.79% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  87.14% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95%, 100% { opacity: 1; transform: none; }
}
@keyframes la-ruler-dimension-line-head {
  0% { opacity: 0; transform: translate(10.8px, 8.8px) scale(.2); animation-timing-function: steps(1, end); }
  12.14% { opacity: 1; transform: translate(10.8px, 8.8px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.43%, 24.64% { opacity: 1; transform: translate(10.8px, 8.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.86%, 41.07% { opacity: 1; transform: translate(14.1px, 8.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.29%, 57.5% { opacity: 1; transform: translate(17.5px, 8.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.71%, 75% { opacity: 1; transform: translate(20.8px, 8.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.57% { opacity: 1; transform: translate(20.8px, 8.6px) scale(.2); animation-timing-function: steps(1, end); }
  78.64%, 100% { opacity: 0; transform: none; }
}
@keyframes la-ruler-dimension-line-mark-0 {
  0%, 2.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  8.64% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  16.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.29%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-ruler-dimension-line-mark-1 {
  0%, 5.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  11.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  16.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.29%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-ruler-dimension-line-mark-2 {
  0%, 8.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  14.36% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  49.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.14%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-ruler-dimension-line-mark-3 {
  0%, 11.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  17.21% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  65.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ruler-dimension-line .la-ruler-dimension-line__line, .la-ruler-dimension-line .la-ruler-dimension-line__fx-worm, .la-ruler-dimension-line .la-ruler-dimension-line__ends, .la-ruler-dimension-line .la-ruler-dimension-line__fx-head, .la-ruler-dimension-line .la-ruler-dimension-line__mark-0, .la-ruler-dimension-line .la-ruler-dimension-line__mark-1, .la-ruler-dimension-line .la-ruler-dimension-line__mark-2, .la-ruler-dimension-line .la-ruler-dimension-line__mark-3 { animation: none !important; } }
`

export function RulerDimensionLineIcon({ size = 24, animate, className, ...props }: RulerDimensionLineIconProps) {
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
      className={`la-ruler-dimension-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ruler-dimension-line__mark-1" pathLength={1} d="M10 15v-3" />
      <path className="la-ruler-dimension-line__mark-2" pathLength={1} d="M14 15v-3" />
      <path className="la-ruler-dimension-line__mark-3" pathLength={1} d="M18 15v-3" />
      <g className="la-ruler-dimension-line__ends">
        <path d="M2 8V4" />
        <path d="M22 8V4" />
      </g>
      <path className="la-ruler-dimension-line__line" d="M22 6H2" />
      <path className="la-ruler-dimension-line__mark-0" pathLength={1} d="M6 15v-3" />
      <rect x="2" y="12" width="20" height="8" rx="2" />
      <path className="la-ruler-dimension-line__fx-worm" d="M2 6C8.7 6 15.3 6 22 6" />
      <g className="la-ruler-dimension-line__fx-head">
        <circle className="la-ruler-dimension-line__fx-head-a" r="1.7" fill="currentColor" stroke="none" />
        <path className="la-ruler-dimension-line__fx-head-b" strokeWidth={1} d="M.2-1.3.6-3.5M.9-1.1 2.2-2.8" />
      </g>
    </svg>
  )
}

export default RulerDimensionLineIcon
