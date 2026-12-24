import { type SVGProps, useId } from 'react'

export interface SquareArrowDownRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moving on: the arrow draws back, runs out under the frame the way it points while the next one follows it in from
// the other side, slows down and stops in the middle.
const css = `
.la-square-arrow-down-right .la-square-arrow-down-right__fx-next { opacity: 0; }
.la-square-arrow-down-right:hover .la-square-arrow-down-right__run, .la-square-arrow-down-right.la-on .la-square-arrow-down-right__run { animation: la-square-arrow-down-right-run 0.85s both; }
.la-square-arrow-down-right:hover .la-square-arrow-down-right__fx-next, .la-square-arrow-down-right.la-on .la-square-arrow-down-right__fx-next { animation: la-square-arrow-down-right-next 0.85s both; }
@keyframes la-square-arrow-down-right-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.65% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.47% { transform: translate(13px, 13px); animation-timing-function: steps(1, end); }
  96.71%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-right-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.65% { opacity: 1; animation-timing-function: steps(1, end); }
  96.71%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-right .la-square-arrow-down-right__run, .la-square-arrow-down-right .la-square-arrow-down-right__fx-next { animation: none !important; } }
`

export function SquareArrowDownRightIcon({ size = 24, animate, className, ...props }: SquareArrowDownRightIconProps) {
  const id = `la-square-arrow-down-right-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="4" y="4" width="16" height="16" rx="1" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-square-arrow-down-right__run">
          <path d="M15 15 9 9" />
          <path d="M9 15h6V9" />
          <g className="la-square-arrow-down-right__fx-next" transform="translate(-13 -13)">
            <path className="la-square-arrow-down-right__fx-next-arrow" d="M15 15 9 9" />
            <path className="la-square-arrow-down-right__fx-next-arrow" d="M9 15h6V9" />
          </g>
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareArrowDownRightIcon
