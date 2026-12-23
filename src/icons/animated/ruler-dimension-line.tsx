import type { SVGProps } from 'react'

export interface RulerDimensionLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Measuring: the right end of the dimension line slides in and the ruler marks draw back as it passes; then it runs out
// to the full length and the marks drop down one by one behind it.
const css = `
.la-ruler-dimension-line .la-ruler-dimension-line__tick-1, .la-ruler-dimension-line .la-ruler-dimension-line__tick-2, .la-ruler-dimension-line .la-ruler-dimension-line__tick-3, .la-ruler-dimension-line .la-ruler-dimension-line__tick-4 { transform-box: view-box; transform-origin: 0 12px; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__jaw, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__jaw { animation: la-ruler-dimension-line-jaw 1.1s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__line, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__line { animation: la-ruler-dimension-line-line 1.1s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__tick-1, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__tick-1 { animation: la-ruler-dimension-line-tick-1 1.1s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__tick-2, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__tick-2 { animation: la-ruler-dimension-line-tick-2 1.1s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__tick-3, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__tick-3 { animation: la-ruler-dimension-line-tick-3 1.1s both; }
.la-ruler-dimension-line:hover .la-ruler-dimension-line__tick-4, .la-ruler-dimension-line.la-on .la-ruler-dimension-line__tick-4 { animation: la-ruler-dimension-line-tick-4 1.1s both; }
@keyframes la-ruler-dimension-line-jaw {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 42% { transform: translateX(-14px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-ruler-dimension-line-line {
  0% { stroke-dasharray: 21 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 42% { stroke-dasharray: 7 40; stroke-dashoffset: -14; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  82%, 100% { stroke-dasharray: 21 40; stroke-dashoffset: 0; }
}
@keyframes la-ruler-dimension-line-tick-1 {
  0%, 19.2% { transform: none; animation-timing-function: ease-in; }
  26.2%, 46.5% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.5%, 100% { transform: none; }
}
@keyframes la-ruler-dimension-line-tick-2 {
  0%, 13% { transform: none; animation-timing-function: ease-in; }
  20%, 52.4% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.4%, 100% { transform: none; }
}
@keyframes la-ruler-dimension-line-tick-3 {
  0%, 7.6% { transform: none; animation-timing-function: ease-in; }
  14.6%, 57.9% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.9%, 100% { transform: none; }
}
@keyframes la-ruler-dimension-line-tick-4 {
  0%, 4.1% { transform: none; animation-timing-function: ease-in; }
  11.1%, 63% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ruler-dimension-line .la-ruler-dimension-line__jaw, .la-ruler-dimension-line .la-ruler-dimension-line__line, .la-ruler-dimension-line .la-ruler-dimension-line__tick-1, .la-ruler-dimension-line .la-ruler-dimension-line__tick-2, .la-ruler-dimension-line .la-ruler-dimension-line__tick-3, .la-ruler-dimension-line .la-ruler-dimension-line__tick-4 { animation: none !important; } }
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
      <path className="la-ruler-dimension-line__tick-2" d="M10 15v-3" />
      <path className="la-ruler-dimension-line__tick-3" d="M14 15v-3" />
      <path className="la-ruler-dimension-line__tick-4" d="M18 15v-3" />
      <path d="M2 8V4" />
      <path className="la-ruler-dimension-line__line" d="M22 6H2" />
      <path className="la-ruler-dimension-line__jaw" d="M22 8V4" />
      <path className="la-ruler-dimension-line__tick-1" d="M6 15v-3" />
      <rect x="2" y="12" width="20" height="8" rx="2" />
    </svg>
  )
}

export default RulerDimensionLineIcon
