import { type SVGProps, useId } from 'react'

export interface CircleUserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected: the frame closes in round the person until it is a solid badge with a light avatar in it, stays lit for a
// beat and opens up again.
const css = `
.la-circle-user-round .la-circle-user-round__fx-solid { opacity: 0; }
.la-circle-user-round .la-circle-user-round__hollow-frame { transform-box: view-box; transform-origin: 12px 11px; }
.la-circle-user-round:hover .la-circle-user-round__fx-solid, .la-circle-user-round.la-on .la-circle-user-round__fx-solid { animation: la-circle-user-round-fx-solid 0.95s both; }
.la-circle-user-round:hover .la-circle-user-round__hollow-frame, .la-circle-user-round.la-on .la-circle-user-round__hollow-frame { animation: la-circle-user-round-hollow-frame 0.95s both; }
.la-circle-user-round:hover .la-circle-user-round__person, .la-circle-user-round.la-on .la-circle-user-round__person { animation: la-circle-user-round-person 0.95s both; }
@keyframes la-circle-user-round-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  99.89% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-circle-user-round-hollow-frame {
  0% { transform: scale(0.93); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.11%, 57.89% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.89% { transform: scale(0.93); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-circle-user-round-person {
  0%, 24.21% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 56.84% { stroke-width: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  77.89%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-user-round .la-circle-user-round__fx-solid, .la-circle-user-round .la-circle-user-round__hollow-frame, .la-circle-user-round .la-circle-user-round__person { animation: none !important; } }
`

export function CircleUserRoundIcon({ size = 24, animate, className, ...props }: CircleUserRoundIconProps) {
  const id = `la-circle-user-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-circle-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <circle className="la-circle-user-round__hollow-frame" cx="12" cy="12" r="10" />
          </g>
          <circle cx="12" cy="11" r="4" fill="#000" stroke="none" />
          <path d="M6.343 19A6 6 0 0 1 17.657 19A9 9 0 0 1 6.343 19z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-user-round__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <circle className="la-circle-user-round__fx-solid-frame" cx="12" cy="12" r="10" />
      </g>
      <g className="la-circle-user-round__person">
        <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
        <circle cx="12" cy="11" r="4" />
      </g>
    </svg>
  )
}

export default CircleUserRoundIcon
