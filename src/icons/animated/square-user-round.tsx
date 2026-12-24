import { type SVGProps, useId } from 'react'

export interface SquareUserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected: the frame closes in round the person until it is a solid badge with a light avatar in it, stays lit for a
// beat and opens up again.
const css = `
.la-square-user-round .la-square-user-round__fx-solid { opacity: 0; }
.la-square-user-round .la-square-user-round__hollow-frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-user-round:hover .la-square-user-round__fx-solid, .la-square-user-round.la-on .la-square-user-round__fx-solid { animation: la-square-user-round-fx-solid 0.95s both; }
.la-square-user-round:hover .la-square-user-round__hollow-frame, .la-square-user-round.la-on .la-square-user-round__hollow-frame { animation: la-square-user-round-hollow-frame 0.95s both; }
.la-square-user-round:hover .la-square-user-round__person, .la-square-user-round.la-on .la-square-user-round__person { animation: la-square-user-round-person 0.95s both; }
@keyframes la-square-user-round-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  99.89% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-square-user-round-hollow-frame {
  0% { transform: scale(0.93); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.11%, 57.89% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.89% { transform: scale(0.93); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-square-user-round-person {
  0%, 24.21% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 56.84% { stroke-width: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  77.89%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-square-user-round .la-square-user-round__fx-solid, .la-square-user-round .la-square-user-round__hollow-frame, .la-square-user-round .la-square-user-round__person { animation: none !important; } }
`

export function SquareUserRoundIcon({ size = 24, animate, className, ...props }: SquareUserRoundIconProps) {
  const id = `la-square-user-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-square-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <rect className="la-square-user-round__hollow-frame" x="3" y="3" width="18" height="18" rx="2" />
          </g>
          <circle cx="12" cy="11" r="4" fill="#000" stroke="none" />
          <path d="M6.08 20a6 6 0 0 1 11.84 0z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-user-round__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <rect className="la-square-user-round__fx-solid-frame" x="3" y="3" width="18" height="18" rx="2" />
      </g>
      <g className="la-square-user-round__person">
        <path d="M18 21a6 6 0 0 0-12 0" />
        <circle cx="12" cy="11" r="4" />
      </g>
    </svg>
  )
}

export default SquareUserRoundIcon
