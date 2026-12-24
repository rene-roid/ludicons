import { type SVGProps } from 'react'

export interface RulerDimensionLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Measured: the right end of the dimension line slides in, and the marks on the ruler draw back as it passes; then it is pulled out to full
// length again, and the marks drop in one after another behind it.
const css = `
.la-ruler-dimension-line:hover .la-ruler-dimension-line__end, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__end { animation: la-ruler-dimension-line-end 0.82s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__line, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__line { animation: la-ruler-dimension-line-line 0.82s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__mark-2, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__mark-2 { animation: la-ruler-dimension-line-mark-2 0.82s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__mark-3, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__mark-3 { animation: la-ruler-dimension-line-mark-3 0.82s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__mark-4, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__mark-4 { animation: la-ruler-dimension-line-mark-4 0.82s both; }
@keyframes la-ruler-dimension-line-end {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.71%, 37.8% { transform: translateX(-15px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82.93%, 100% { transform: none; }
}
@keyframes la-ruler-dimension-line-line {
  0% { stroke-dasharray: 20.5 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.71%, 37.8% { stroke-dasharray: 5.5 60; stroke-dashoffset: -15; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82.93%, 100% { stroke-dasharray: 20.5 60; stroke-dashoffset: 0; }
}
@keyframes la-ruler-dimension-line-mark-2 {
  0%, 16.59% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.9% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  24.15% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  49.15% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.56%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-ruler-dimension-line-mark-3 {
  0%, 11.59% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.9% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  19.15% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  54.63% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.05%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-ruler-dimension-line-mark-4 {
  0%, 8.41% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.73% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  15.98% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  60.98% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.39%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ruler-dimension-line .la-ruler-dimension-line__end, .la-ruler-dimension-line .la-ruler-dimension-line__line, .la-ruler-dimension-line .la-ruler-dimension-line__mark-2, .la-ruler-dimension-line .la-ruler-dimension-line__mark-3, .la-ruler-dimension-line .la-ruler-dimension-line__mark-4 { animation: none !important; } }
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
      <path className="la-ruler-dimension-line__mark-2" pathLength={1} d="M10 15v-3" />
      <path className="la-ruler-dimension-line__mark-3" pathLength={1} d="M14 15v-3" />
      <path className="la-ruler-dimension-line__mark-4" pathLength={1} d="M18 15v-3" />
      <path d="M2 8V4" />
      <path className="la-ruler-dimension-line__line" d="M22 6H2" />
      <path className="la-ruler-dimension-line__end" d="M22 8V4" />
      <path d="M6 15v-3" />
      <rect x="2" y="12" width="20" height="8" rx="2" />
    </svg>
  )
}

export default RulerDimensionLineIcon
