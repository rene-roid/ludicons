import type { SVGProps } from 'react'

export interface ChevronLeftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It opens what it points at (shared by the four single chevrons): the chevron steps back out of the way and the lines
// of a menu shoot out one after another the way it points; the open menu stays up for a moment, then it is folded away
// again and the chevron comes home.
const css = `
.la-chevron-left-playful .la-chevron-left-playful__fx-item { opacity: 0; }
.la-chevron-left-playful:hover .la-chevron-left-playful__chevron, .la-chevron-left-playful.la-on .la-chevron-left-playful__chevron { animation: la-chevron-left-playful-step 1.05s both; }
.la-chevron-left-playful:hover .la-chevron-left-playful__fx-item-1, .la-chevron-left-playful.la-on .la-chevron-left-playful__fx-item-1 { animation: la-chevron-left-playful-item-1 1.05s both; }
.la-chevron-left-playful:hover .la-chevron-left-playful__fx-item-2, .la-chevron-left-playful.la-on .la-chevron-left-playful__fx-item-2 { animation: la-chevron-left-playful-item-2 1.05s both; }
.la-chevron-left-playful:hover .la-chevron-left-playful__fx-item-3, .la-chevron-left-playful.la-on .la-chevron-left-playful__fx-item-3 { animation: la-chevron-left-playful-item-3 1.05s both; }
@keyframes la-chevron-left-playful-step {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 75.24% { transform: translate(5.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-chevron-left-playful-item-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  12.38% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.43%, 63.81% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.19% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  76.29%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; }
}
@keyframes la-chevron-left-playful-item-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.05%, 58.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.48% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  70.57%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; }
}
@keyframes la-chevron-left-playful-item-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  27.62% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67%, 52.38% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.76% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  64.86%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-left-playful .la-chevron-left-playful__chevron, .la-chevron-left-playful .la-chevron-left-playful__fx-item-1, .la-chevron-left-playful .la-chevron-left-playful__fx-item-2, .la-chevron-left-playful .la-chevron-left-playful__fx-item-3 { animation: none !important; } }
`

export function ChevronLeftPlayfulIcon({ size = 24, animate, className, ...props }: ChevronLeftPlayfulIconProps) {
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
      className={`la-chevron-left-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-left-playful__chevron" d="m15 18-6-6 6-6" />
      <path className="la-chevron-left-playful__fx-item la-chevron-left-playful__fx-item-1" pathLength={1} d="M10.5 6h-8" />
      <path className="la-chevron-left-playful__fx-item la-chevron-left-playful__fx-item-2" pathLength={1} d="M9.5 12h-7" />
      <path className="la-chevron-left-playful__fx-item la-chevron-left-playful__fx-item-3" pathLength={1} d="M10.5 18h-8" />
    </svg>
  )
}

export default ChevronLeftPlayfulIcon
