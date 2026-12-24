import { type SVGProps, useId } from 'react'

export interface UserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected: the outline closes in on itself until the person is a solid avatar, shoulders first and the head just
// behind, stays lit for a beat and opens up again the same way.
const css = `
.la-user-round .la-user-round__fx-solid { opacity: 0; }
.la-user-round .la-user-round__hollow-body { transform-box: view-box; transform-origin: 12px 22px; }
.la-user-round .la-user-round__hollow-head { transform-box: view-box; transform-origin: 12px 8px; }
.la-user-round:hover .la-user-round__fx-solid, .la-user-round.la-on .la-user-round__fx-solid { animation: la-user-round-fx-solid 0.88s both; }
.la-user-round:hover .la-user-round__hollow-body, .la-user-round.la-on .la-user-round__hollow-body { animation: la-user-round-hollow-body 0.88s both; }
.la-user-round:hover .la-user-round__hollow-head, .la-user-round.la-on .la-user-round__hollow-head { animation: la-user-round-hollow-head 0.88s both; }
@keyframes la-user-round-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  98.86% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-round-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.36%, 53.41% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90.91%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-round-hollow-head {
  0%, 7.95% { transform: scale(0.85); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.32%, 61.36% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.86%, 99.89% { transform: scale(0.85); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round .la-user-round__fx-solid, .la-user-round .la-user-round__hollow-body, .la-user-round .la-user-round__hollow-head { animation: none !important; } }
`

export function UserRoundIcon({ size = 24, animate, className, ...props }: UserRoundIconProps) {
  const id = `la-user-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user-round__hollow-body" d="M20 23v-2a8 8 0 0 0-16 0v2z" />
            <circle className="la-user-round__hollow-head" cx="12" cy="8" r="5" />
          </g>
        </mask>
      </defs>
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
      <g className="la-user-round__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-user-round__fx-solid-body" d="M20 22v-1a8 8 0 0 0-16 0v1z" />
        <circle className="la-user-round__fx-solid-head" cx="12" cy="8" r="5" />
      </g>
    </svg>
  )
}

export default UserRoundIcon
