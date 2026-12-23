import type { SVGProps } from 'react'

export interface SquareArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ram: the arrow backs up to the far side of the box, charges the way it points and rams the bottom wall from the
// inside, knocking the whole box 2u along with it; they lean there for a beat, then both ease home. The box only
// starts to move in the frame the arrowhead gets there.
const css = `
.la-square-arrow-down:hover .la-square-arrow-down__arrow, .la-square-arrow-down.la-on .la-square-arrow-down__arrow { animation: la-square-arrow-down-charge 1s both; }
.la-square-arrow-down:hover .la-square-arrow-down__box, .la-square-arrow-down.la-on .la-square-arrow-down__box { animation: la-square-arrow-down-shove 1s both; }
@keyframes la-square-arrow-down-charge {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 27% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  38% { transform: translateY(3px); animation-timing-function: linear; }
  42%, 53% { transform: translateY(5px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-shove {
  0%, 38% { transform: none; animation-timing-function: linear; }
  42%, 53% { transform: translateY(2px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down .la-square-arrow-down__arrow, .la-square-arrow-down .la-square-arrow-down__box { animation: none !important; } }
`

export function SquareArrowDownIcon({ size = 24, animate, className, ...props }: SquareArrowDownIconProps) {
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
      className={`la-square-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-square-arrow-down__box" width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-arrow-down__arrow">
        <path d="M12 8v8" />
        <path d="m8 12 4 4 4-4" />
      </g>
    </svg>
  )
}

export default SquareArrowDownIcon
