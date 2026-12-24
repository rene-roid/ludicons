import { type SVGProps, useId } from 'react'

export interface UsersRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected together: the outline of the person in front closes in on itself into a solid avatar, and the one behind
// follows; they stay lit for a beat and open up again in the same order.
const css = `
.la-users-round .la-users-round__fx-solid { opacity: 0; }
.la-users-round .la-users-round__hollow-body { transform-box: view-box; transform-origin: 10px 22px; }
.la-users-round .la-users-round__hollow-head { transform-box: view-box; transform-origin: 10px 8px; }
.la-users-round .la-users-round__hollow-body-2 { transform-box: view-box; transform-origin: 21px 21px; }
.la-users-round .la-users-round__hollow-head-2 { transform-box: view-box; transform-origin: 18.3px 8px; }
.la-users-round:hover .la-users-round__fx-solid, .la-users-round.la-on .la-users-round__fx-solid { animation: la-users-round-fx-solid 0.95s both; }
.la-users-round:hover .la-users-round__hollow-body, .la-users-round.la-on .la-users-round__hollow-body { animation: la-users-round-hollow-body 0.95s both; }
.la-users-round:hover .la-users-round__hollow-head, .la-users-round.la-on .la-users-round__hollow-head { animation: la-users-round-hollow-head 0.95s both; }
.la-users-round:hover .la-users-round__hollow-body-2, .la-users-round.la-on .la-users-round__hollow-body-2 { animation: la-users-round-hollow-body-2 0.95s both; }
.la-users-round:hover .la-users-round__hollow-head-2, .la-users-round.la-on .la-users-round__hollow-head-2 { animation: la-users-round-hollow-head-2 0.95s both; }
@keyframes la-users-round-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  98.95% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-users-round-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.68%, 49.47% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84.21%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-users-round-hollow-head {
  0%, 7.37% { transform: scale(0.85); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.05%, 56.84% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  91.58%, 99.89% { transform: scale(0.85); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-users-round-hollow-body-2 {
  0%, 7.37% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.05%, 56.84% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  91.58%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-users-round-hollow-head-2 {
  0%, 14.74% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.42%, 64.21% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.95%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-users-round .la-users-round__fx-solid, .la-users-round .la-users-round__hollow-body, .la-users-round .la-users-round__hollow-head, .la-users-round .la-users-round__hollow-body-2, .la-users-round .la-users-round__hollow-head-2 { animation: none !important; } }
`

export function UsersRoundIcon({ size = 24, animate, className, ...props }: UsersRoundIconProps) {
  const id = `la-users-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-users-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-users-round__hollow-body" d="M18 23v-2a8 8 0 0 0-16 0v2z" />
            <circle className="la-users-round__hollow-head" cx="10" cy="8" r="5" />
            <path className="la-users-round__hollow-body-2" d="M22 22v-2c0-3.37-2-6.5-4-8H17v10z" />
            <path className="la-users-round__hollow-head-2" d="M18 12a5 5 0 0 0-.45-8.3H16V12z" />
          </g>
        </mask>
      </defs>
      <path d="M18 21a8 8 0 0 0-16 0" />
      <circle cx="10" cy="8" r="5" />
      <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
      <g className="la-users-round__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-users-round__fx-solid-body" d="M18 22v-1a8 8 0 0 0-16 0v1z" />
        <circle className="la-users-round__fx-solid-head" cx="10" cy="8" r="5" />
        <path className="la-users-round__fx-solid-body-2" d="M22 21v-1c0-3.37-2-6.5-4-8c1.6 1.7 2.9 4.6 2.9 9z" />
        <path className="la-users-round__fx-solid-head-2" d="M18 12a5 5 0 0 0-.45-8.3A8.7 8.7 0 0 1 18 12z" />
      </g>
    </svg>
  )
}

export default UsersRoundIcon
