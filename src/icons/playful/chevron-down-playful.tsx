import type { SVGProps } from 'react'

export interface ChevronDownPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It opens what it points at (shared by the four single chevrons): the chevron steps back out of the way and the lines
// of a menu drop out from under it one after another; the open menu stays up for a moment, then it is folded away
// again and the chevron comes home.
const css = `
.la-chevron-down-playful .la-chevron-down-playful__fx-item { opacity: 0; }
.la-chevron-down-playful .la-chevron-down-playful__fx-item-1, .la-chevron-down-playful .la-chevron-down-playful__fx-item-2, .la-chevron-down-playful .la-chevron-down-playful__fx-item-3 { transform-box: view-box; transform-origin: 12px 12px; }
.la-chevron-down-playful:hover .la-chevron-down-playful__chevron, .la-chevron-down-playful.la-on .la-chevron-down-playful__chevron { animation: la-chevron-down-playful-step 1.05s both; }
.la-chevron-down-playful:hover .la-chevron-down-playful__fx-item-1, .la-chevron-down-playful.la-on .la-chevron-down-playful__fx-item-1 { animation: la-chevron-down-playful-item-1 1.05s both; }
.la-chevron-down-playful:hover .la-chevron-down-playful__fx-item-2, .la-chevron-down-playful.la-on .la-chevron-down-playful__fx-item-2 { animation: la-chevron-down-playful-item-2 1.05s both; }
.la-chevron-down-playful:hover .la-chevron-down-playful__fx-item-3, .la-chevron-down-playful.la-on .la-chevron-down-playful__fx-item-3 { animation: la-chevron-down-playful-item-3 1.05s both; }
@keyframes la-chevron-down-playful-step {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 75.24% { transform: translate(0px, -5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-chevron-down-playful-item-1 {
  0% { opacity: 0; transform: translate(0px, -1px); animation-timing-function: steps(1, end); }
  16.19% { opacity: 1; transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.48%, 64.76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84% { opacity: 1; transform: translate(0px, -1px) scale(0, 1); animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: translate(0px, -1px) scale(0, 1); }
}
@keyframes la-chevron-down-playful-item-2 {
  0% { opacity: 0; transform: translate(0px, -4px); animation-timing-function: steps(1, end); }
  23.81% { opacity: 1; transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.1%, 57.62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  76% { opacity: 1; transform: translate(0px, -4px) scale(0, 1); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translate(0px, -4px) scale(0, 1); }
}
@keyframes la-chevron-down-playful-item-3 {
  0% { opacity: 0; transform: translate(0px, -4px); animation-timing-function: steps(1, end); }
  31.43% { opacity: 1; transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.71%, 50.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  68% { opacity: 1; transform: translate(0px, -4px) scale(0, 1); animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; transform: translate(0px, -4px) scale(0, 1); }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-down-playful .la-chevron-down-playful__chevron, .la-chevron-down-playful .la-chevron-down-playful__fx-item-1, .la-chevron-down-playful .la-chevron-down-playful__fx-item-2, .la-chevron-down-playful .la-chevron-down-playful__fx-item-3 { animation: none !important; } }
`

export function ChevronDownPlayfulIcon({ size = 24, animate, className, ...props }: ChevronDownPlayfulIconProps) {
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
      className={`la-chevron-down-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-down-playful__chevron" d="m6 9 6 6 6-6" />
      <path className="la-chevron-down-playful__fx-item la-chevron-down-playful__fx-item-1" d="M6 13h12" />
      <path className="la-chevron-down-playful__fx-item la-chevron-down-playful__fx-item-2" d="M6 17h12" />
      <path className="la-chevron-down-playful__fx-item la-chevron-down-playful__fx-item-3" d="M6 21h12" />
    </svg>
  )
}

export default ChevronDownPlayfulIcon
