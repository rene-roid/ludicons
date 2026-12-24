import { type SVGProps, useId } from 'react'

export interface SquareArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moving on: the arrow draws back, runs out under the frame the way it points while the next one follows it in from
// the other side, slows down and stops in the middle.
const css = `
.la-square-arrow-right .la-square-arrow-right__fx-next { opacity: 0; }
.la-square-arrow-right:hover .la-square-arrow-right__run, .la-square-arrow-right.la-on .la-square-arrow-right__run { animation: la-square-arrow-right-run 0.85s both; }
.la-square-arrow-right:hover .la-square-arrow-right__fx-next, .la-square-arrow-right.la-on .la-square-arrow-right__fx-next { animation: la-square-arrow-right-next 0.85s both; }
@keyframes la-square-arrow-right-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.65% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.47% { transform: translate(15px, 0px); animation-timing-function: steps(1, end); }
  96.71%, 100% { transform: none; }
}
@keyframes la-square-arrow-right-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.65% { opacity: 1; animation-timing-function: steps(1, end); }
  96.71%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-right .la-square-arrow-right__run, .la-square-arrow-right .la-square-arrow-right__fx-next { animation: none !important; } }
`

export function SquareArrowRightIcon({ size = 24, animate, className, ...props }: SquareArrowRightIconProps) {
  const id = `la-square-arrow-right-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="4" y="4" width="16" height="16" rx="1" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-square-arrow-right__run">
          <path d="M8 12h8" />
          <path d="m12 16 4-4-4-4" />
          <g className="la-square-arrow-right__fx-next" transform="translate(-15 0)">
            <path className="la-square-arrow-right__fx-next-arrow" d="M8 12h8" />
            <path className="la-square-arrow-right__fx-next-arrow" d="m12 16 4-4-4-4" />
          </g>
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareArrowRightIcon
