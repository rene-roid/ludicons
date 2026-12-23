import type { SVGProps } from 'react'

export interface SquarePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The expand box of a tree view: the plus's upright winds back, falls a quarter turn flat onto the crossbar so the box
// reads minus (expanded, square-minus's twin), the box takes the slap with a rigid 1px dip, and it swings back up into a plus.
const css = `
.la-square-plus .la-square-plus__upright { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-plus:hover .la-square-plus__box, .la-square-plus.la-on .la-square-plus__box { animation: la-square-plus-slap 1s both; }
.la-square-plus:hover .la-square-plus__upright, .la-square-plus.la-on .la-square-plus__upright { animation: la-square-plus-toggle 1s both; }
@keyframes la-square-plus-toggle {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .9, .45); }
  32%, 58% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.15, .65, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-plus-slap {
  0%, 31.9% { transform: none; animation-timing-function: steps(1, end); }
  32%, 40% { transform: translateY(1px); animation-timing-function: ease-out; }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-plus .la-square-plus__box, .la-square-plus .la-square-plus__upright { animation: none !important; } }
`

export function SquarePlusIcon({ size = 24, animate, className, ...props }: SquarePlusIconProps) {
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
      className={`la-square-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-plus__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M8 12h8" />
        <path className="la-square-plus__upright" d="M12 8v8" />
      </g>
    </svg>
  )
}

export default SquarePlusIcon
