import type { SVGProps } from 'react'

export interface SquareArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ram: the arrow backs up to the far side of the box, charges the way it points and rams the left wall from the
// inside, knocking the whole box 2u along with it; they lean there for a beat, then both ease home. The box only
// starts to move in the frame the arrowhead gets there.
const css = `
.la-square-arrow-left:hover .la-square-arrow-left__arrow, .la-square-arrow-left.la-on .la-square-arrow-left__arrow { animation: la-square-arrow-left-charge 1s both; }
.la-square-arrow-left:hover .la-square-arrow-left__box, .la-square-arrow-left.la-on .la-square-arrow-left__box { animation: la-square-arrow-left-shove 1s both; }
@keyframes la-square-arrow-left-charge {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 27% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  38% { transform: translateX(-3px); animation-timing-function: linear; }
  42%, 53% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-arrow-left-shove {
  0%, 38% { transform: none; animation-timing-function: linear; }
  42%, 53% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-left .la-square-arrow-left__arrow, .la-square-arrow-left .la-square-arrow-left__box { animation: none !important; } }
`

export function SquareArrowLeftIcon({ size = 24, animate, className, ...props }: SquareArrowLeftIconProps) {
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
      className={`la-square-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-square-arrow-left__box" width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-arrow-left__arrow">
        <path d="m12 8-4 4 4 4" />
        <path d="M16 12H8" />
      </g>
    </svg>
  )
}

export default SquareArrowLeftIcon
