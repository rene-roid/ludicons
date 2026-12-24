import { useId, type SVGProps } from 'react'

export interface SquareArrowDownRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A direction sign lights up: ink floods the box towards the bottom right corner until it is a solid sign with a
// white arrow, and arrows stream through it the way it points, one after another, slowing down until the last one
// stops in the middle; then the light runs out the same way and the arrow is black again. Whatever part of an arrow
// is over the ink is cut out of it, so it is always white on black or black on white.
const css = `
.la-square-arrow-down-right .la-square-arrow-down-right__fx-ink, .la-square-arrow-down-right .la-square-arrow-down-right__fx-next { opacity: 0; }
.la-square-arrow-down-right:hover .la-square-arrow-down-right__run, .la-square-arrow-down-right.la-on .la-square-arrow-down-right__run { animation: la-square-arrow-down-right-run 1.15s both; }
.la-square-arrow-down-right:hover .la-square-arrow-down-right__fx-ink, .la-square-arrow-down-right.la-on .la-square-arrow-down-right__fx-ink { animation: la-square-arrow-down-right-ink 1.15s both; }
.la-square-arrow-down-right:hover .la-square-arrow-down-right__fx-next, .la-square-arrow-down-right.la-on .la-square-arrow-down-right__fx-next { animation: la-square-arrow-down-right-next 1.15s both; }
@keyframes la-square-arrow-down-right-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.4% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  76.5%, 93% { transform: translate(26px, 26px); animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: none; }
}
@keyframes la-square-arrow-down-right-ink {
  0% { transform: translate(-20px, -20px); opacity: 0; animation-timing-function: steps(1, end); }
  5.2% { transform: translate(-18.5px, -18.5px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.6%, 74.8% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.2% { transform: translate(18.5px, 18.5px); opacity: 1; animation-timing-function: steps(1, end); }
  92.3%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-arrow-down-right-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.3% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-arrow-down-right .la-square-arrow-down-right__run, .la-square-arrow-down-right .la-square-arrow-down-right__fx-ink, .la-square-arrow-down-right .la-square-arrow-down-right__fx-next { animation: none !important; } }
`

export function SquareArrowDownRightIcon({ size = 24, animate, className, ...props }: SquareArrowDownRightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-square-arrow-down-right-outside-${uid}`
  const cutoutId = `la-square-arrow-down-right-cutout-${uid}`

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
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="none" />
          <path className="la-square-arrow-down-right__fx-ink" d="M12-8 32 12 12 32-8 12Z" fill="#000" stroke="none" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="#fff" stroke="none" />
          <g className="la-square-arrow-down-right__run" stroke="#000">
            <path d="M15 15 9 9" />
            <path d="M9 15h6V9" />
            <g transform="translate(-13 -13)"><path d="M15 15 9 9" /><path d="M9 15h6V9" /></g>
            <g transform="translate(-26 -26)"><path d="M15 15 9 9" /><path d="M9 15h6V9" /></g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#${outsideId})`}>
        <g className="la-square-arrow-down-right__run">
          <path d="M15 15 9 9" />
          <path d="M9 15h6V9" />
          <path className="la-square-arrow-down-right__fx-next" transform="translate(-13 -13)" d="M15 15 9 9" />
          <path className="la-square-arrow-down-right__fx-next" transform="translate(-13 -13)" d="M9 15h6V9" />
          <path className="la-square-arrow-down-right__fx-next" transform="translate(-26 -26)" d="M15 15 9 9" />
          <path className="la-square-arrow-down-right__fx-next" transform="translate(-26 -26)" d="M9 15h6V9" />
        </g>
      </g>
      <g mask={`url(#${cutoutId})`}>
        <path className="la-square-arrow-down-right__fx-ink" d="M12-8 32 12 12 32-8 12Z" fill="currentColor" stroke="none" />
      </g>
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default SquareArrowDownRightIcon
