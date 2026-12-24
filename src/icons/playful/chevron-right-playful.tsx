import type { SVGProps } from 'react'

export interface ChevronRightPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It opens what it points at (shared by the four single chevrons): the chevron steps back out of the way and the lines
// of a menu shoot out one after another the way it points; the open menu stays up for a moment, then it is folded away
// again and the chevron comes home.
const css = `
.la-chevron-right-playful .la-chevron-right-playful__fx-item { opacity: 0; }
.la-chevron-right-playful:hover .la-chevron-right-playful__chevron, .la-chevron-right-playful.la-on .la-chevron-right-playful__chevron { animation: la-chevron-right-playful-step 1.05s both; }
.la-chevron-right-playful:hover .la-chevron-right-playful__fx-item-1, .la-chevron-right-playful.la-on .la-chevron-right-playful__fx-item-1 { animation: la-chevron-right-playful-item-1 1.05s both; }
.la-chevron-right-playful:hover .la-chevron-right-playful__fx-item-2, .la-chevron-right-playful.la-on .la-chevron-right-playful__fx-item-2 { animation: la-chevron-right-playful-item-2 1.05s both; }
.la-chevron-right-playful:hover .la-chevron-right-playful__fx-item-3, .la-chevron-right-playful.la-on .la-chevron-right-playful__fx-item-3 { animation: la-chevron-right-playful-item-3 1.05s both; }
@keyframes la-chevron-right-playful-step {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 75.24% { transform: translate(-5.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-chevron-right-playful-item-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  12.38% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.43%, 63.81% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.19% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  76.29%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; }
}
@keyframes la-chevron-right-playful-item-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.05%, 58.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.48% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  70.57%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; }
}
@keyframes la-chevron-right-playful-item-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  27.62% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67%, 52.38% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.76% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  64.86%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .98; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-right-playful .la-chevron-right-playful__chevron, .la-chevron-right-playful .la-chevron-right-playful__fx-item-1, .la-chevron-right-playful .la-chevron-right-playful__fx-item-2, .la-chevron-right-playful .la-chevron-right-playful__fx-item-3 { animation: none !important; } }
`

export function ChevronRightPlayfulIcon({ size = 24, animate, className, ...props }: ChevronRightPlayfulIconProps) {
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
      className={`la-chevron-right-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-right-playful__chevron" d="m9 18 6-6-6-6" />
      <path className="la-chevron-right-playful__fx-item la-chevron-right-playful__fx-item-1" pathLength={1} d="M13.5 6h8" />
      <path className="la-chevron-right-playful__fx-item la-chevron-right-playful__fx-item-2" pathLength={1} d="M14.5 12h7" />
      <path className="la-chevron-right-playful__fx-item la-chevron-right-playful__fx-item-3" pathLength={1} d="M13.5 18h8" />
    </svg>
  )
}

export default ChevronRightPlayfulIcon
