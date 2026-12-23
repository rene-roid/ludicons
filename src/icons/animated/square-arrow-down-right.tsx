import type { SVGProps } from 'react'

export interface SquareArrowDownRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ram: the arrow backs up to the far side of the box, charges the way it points at the bottom-right corner from
// the inside, knocking the whole box 2u along with it; they lean there for a beat, then both ease home. It stops
// 2u short of the corner, because the head runs parallel to it and would smear into one blob any closer. The box
// only starts to move in the frame the arrowhead gets there.
const css = `
.la-square-arrow-down-right:hover .la-square-arrow-down-right__arrow, .la-square-arrow-down-right.la-on .la-square-arrow-down-right__arrow { animation: la-square-arrow-down-right-charge 1s both; }
.la-square-arrow-down-right:hover .la-square-arrow-down-right__box, .la-square-arrow-down-right.la-on .la-square-arrow-down-right__box { animation: la-square-arrow-down-right-shove 1s both; }
@keyframes la-square-arrow-down-right-charge {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 27% { transform: translate(-2px, -2px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  38% { transform: translate(2px, 2px); animation-timing-function: linear; }
  42%, 53% { transform: translate(4px, 4px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-right-shove {
  0%, 38% { transform: none; animation-timing-function: linear; }
  42%, 53% { transform: translate(2px, 2px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-right .la-square-arrow-down-right__arrow, .la-square-arrow-down-right .la-square-arrow-down-right__box { animation: none !important; } }
`

export function SquareArrowDownRightIcon({ size = 24, animate, className, ...props }: SquareArrowDownRightIconProps) {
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
      className={`la-square-arrow-down-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-square-arrow-down-right__box" x="3" y="3" width="18" height="18" rx="2" />
      <g className="la-square-arrow-down-right__arrow">
        <path d="M15 15 9 9" />
        <path d="M9 15h6V9" />
      </g>
    </svg>
  )
}

export default SquareArrowDownRightIcon
