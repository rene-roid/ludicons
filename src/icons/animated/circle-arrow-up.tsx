import { type SVGProps, useId } from 'react'

export interface CircleArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moving on: the arrow draws back, runs out under the rim the way it points while the next one follows it in from the
// other side, slows down and stops in the middle.
const css = `
.la-circle-arrow-up .la-circle-arrow-up__fx-next { opacity: 0; }
.la-circle-arrow-up:hover .la-circle-arrow-up__run, .la-circle-arrow-up.la-on .la-circle-arrow-up__run { animation: la-circle-arrow-up-run 0.85s both; }
.la-circle-arrow-up:hover .la-circle-arrow-up__fx-next, .la-circle-arrow-up.la-on .la-circle-arrow-up__fx-next { animation: la-circle-arrow-up-next 0.85s both; }
@keyframes la-circle-arrow-up-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.65% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.47% { transform: translate(0px, -15px); animation-timing-function: steps(1, end); }
  96.71%, 100% { transform: none; }
}
@keyframes la-circle-arrow-up-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.65% { opacity: 1; animation-timing-function: steps(1, end); }
  96.71%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-up .la-circle-arrow-up__run, .la-circle-arrow-up .la-circle-arrow-up__fx-next { animation: none !important; } }
`

export function CircleArrowUpIcon({ size = 24, animate, className, ...props }: CircleArrowUpIconProps) {
  const id = `la-circle-arrow-up-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="9" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-window)`}>
        <g className="la-circle-arrow-up__run">
          <path d="m16 12-4-4-4 4" />
          <path d="M12 16V8" />
          <g className="la-circle-arrow-up__fx-next" transform="translate(0 15)">
            <path className="la-circle-arrow-up__fx-next-arrow" d="m16 12-4-4-4 4" />
            <path className="la-circle-arrow-up__fx-next-arrow" d="M12 16V8" />
          </g>
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleArrowUpIcon
