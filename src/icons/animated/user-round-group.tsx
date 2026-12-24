import { type SVGProps, useId } from 'react'

export interface UserRoundGroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everyone is in: the person in the middle turns solid, their outline closing in on itself, and the two at the sides
// follow; they stay lit for a beat and open up again in the same order.
const css = `
.la-user-round-group .la-user-round-group__fx-solid { opacity: 0; }
.la-user-round-group .la-user-round-group__hollow-body { transform-box: view-box; transform-origin: 12px 22px; }
.la-user-round-group .la-user-round-group__hollow-head { transform-box: view-box; transform-origin: 12px 13px; }
.la-user-round-group .la-user-round-group__hollow-body-2 { transform-box: view-box; transform-origin: 5px 11.5px; }
.la-user-round-group .la-user-round-group__hollow-head-2 { transform-box: view-box; transform-origin: 5.5px 4.5px; }
.la-user-round-group .la-user-round-group__hollow-body-3 { transform-box: view-box; transform-origin: 19px 11.5px; }
.la-user-round-group .la-user-round-group__hollow-head-3 { transform-box: view-box; transform-origin: 18.5px 4.5px; }
.la-user-round-group:hover .la-user-round-group__fx-solid, .la-user-round-group.la-on .la-user-round-group__fx-solid { animation: la-user-round-group-fx-solid 0.94s both; }
.la-user-round-group:hover .la-user-round-group__hollow-body, .la-user-round-group.la-on .la-user-round-group__hollow-body { animation: la-user-round-group-hollow-body 0.94s both; }
.la-user-round-group:hover .la-user-round-group__hollow-head, .la-user-round-group.la-on .la-user-round-group__hollow-head { animation: la-user-round-group-hollow-head 0.94s both; }
.la-user-round-group:hover .la-user-round-group__hollow-body-2, .la-user-round-group.la-on .la-user-round-group__hollow-body-2 { animation: la-user-round-group-hollow-body-2 0.94s both; }
.la-user-round-group:hover .la-user-round-group__hollow-head-2, .la-user-round-group.la-on .la-user-round-group__hollow-head-2 { animation: la-user-round-group-hollow-head-2 0.94s both; }
.la-user-round-group:hover .la-user-round-group__hollow-body-3, .la-user-round-group.la-on .la-user-round-group__hollow-body-3 { animation: la-user-round-group-hollow-body-2 0.94s both; }
.la-user-round-group:hover .la-user-round-group__hollow-head-3, .la-user-round-group.la-on .la-user-round-group__hollow-head-3 { animation: la-user-round-group-hollow-head-2 0.94s both; }
@keyframes la-user-round-group-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  98.94% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-round-group-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.04%, 50% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  85.11%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-round-group-hollow-head {
  0% { transform: scale(0.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.04%, 50% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  85.11%, 99.89% { transform: scale(0.75); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-round-group-hollow-body-2 {
  0%, 13.83% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.87%, 63.83% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.94%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-round-group-hollow-head-2 {
  0%, 13.83% { transform: scale(0.7); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.87%, 63.83% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.94%, 99.89% { transform: scale(0.7); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-group .la-user-round-group__fx-solid, .la-user-round-group .la-user-round-group__hollow-body, .la-user-round-group .la-user-round-group__hollow-head, .la-user-round-group .la-user-round-group__hollow-body-2, .la-user-round-group .la-user-round-group__hollow-head-2, .la-user-round-group .la-user-round-group__hollow-body-3, .la-user-round-group .la-user-round-group__hollow-head-3 { animation: none !important; } }
`

export function UserRoundGroupIcon({ size = 24, animate, className, ...props }: UserRoundGroupIconProps) {
  const id = `la-user-round-group-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-round-group${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user-round-group__hollow-body" d="M17 23v-2a5 5 0 0 0-10 0v2z" />
            <circle className="la-user-round-group__hollow-head" cx="12" cy="13" r="3" />
            <path className="la-user-round-group__hollow-body-2" d="M7.507 7.632A3.5 3.5 0 0 0 2 10.5v2h7v-5z" />
            <circle className="la-user-round-group__hollow-head-2" cx="5.5" cy="4.5" r="2.5" />
            <path className="la-user-round-group__hollow-body-3" d="M16.493 7.632A3.5 3.5 0 0 1 22 10.5v2h-7v-5z" />
            <circle className="la-user-round-group__hollow-head-3" cx="18.5" cy="4.5" r="2.5" />
          </g>
        </mask>
      </defs>
      <path d="M17 21a5 5 0 0 0-10 0" />
      <path d="M22 10.5a3.5 3.5 0 0 0-5.507-2.868" />
      <path d="M7.507 7.632A3.5 3.5 0 0 0 2 10.5" />
      <circle cx="12" cy="13" r="3" />
      <circle cx="18.5" cy="4.5" r="2.5" />
      <circle cx="5.5" cy="4.5" r="2.5" />
      <g className="la-user-round-group__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-user-round-group__fx-solid-body" d="M17 22v-1a5 5 0 0 0-10 0v1z" />
        <circle className="la-user-round-group__fx-solid-head" cx="12" cy="13" r="3" />
        <path className="la-user-round-group__fx-solid-body-2" d="M7.507 7.632A3.5 3.5 0 0 0 2 10.5v1h4.8l1.1-3z" />
        <circle className="la-user-round-group__fx-solid-head-2" cx="5.5" cy="4.5" r="2.5" />
        <path className="la-user-round-group__fx-solid-body-3" d="M16.493 7.632A3.5 3.5 0 0 1 22 10.5v1h-4.8l-1.1-3z" />
        <circle className="la-user-round-group__fx-solid-head-3" cx="18.5" cy="4.5" r="2.5" />
      </g>
    </svg>
  )
}

export default UserRoundGroupIcon
