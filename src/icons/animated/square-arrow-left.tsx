import { type SVGProps, useId } from 'react'

export interface SquareArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moving on: the arrow draws back, runs out under the frame the way it points while the next one follows it in from
// the other side, slows down and stops in the middle.
const css = `
.la-square-arrow-left .la-square-arrow-left__fx-next { opacity: 0; }
.la-square-arrow-left:hover .la-square-arrow-left__run, .la-square-arrow-left.la-on .la-square-arrow-left__run { animation: la-square-arrow-left-run 0.85s both; }
.la-square-arrow-left:hover .la-square-arrow-left__fx-next, .la-square-arrow-left.la-on .la-square-arrow-left__fx-next { animation: la-square-arrow-left-next 0.85s both; }
@keyframes la-square-arrow-left-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.65% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.47% { transform: translate(-15px, 0px); animation-timing-function: steps(1, end); }
  96.71%, 100% { transform: none; }
}
@keyframes la-square-arrow-left-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.65% { opacity: 1; animation-timing-function: steps(1, end); }
  96.71%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-left .la-square-arrow-left__run, .la-square-arrow-left .la-square-arrow-left__fx-next { animation: none !important; } }
`

export function SquareArrowLeftIcon({ size = 24, animate, className, ...props }: SquareArrowLeftIconProps) {
  const id = `la-square-arrow-left-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="4" y="4" width="16" height="16" rx="1" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-square-arrow-left__run">
          <path d="m12 8-4 4 4 4" />
          <path d="M16 12H8" />
          <g className="la-square-arrow-left__fx-next" transform="translate(15 0)">
            <path className="la-square-arrow-left__fx-next-arrow" d="m12 8-4 4 4 4" />
            <path className="la-square-arrow-left__fx-next-arrow" d="M16 12H8" />
          </g>
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareArrowLeftIcon
