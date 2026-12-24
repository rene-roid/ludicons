import { type SVGProps, useId } from 'react'

export interface UserGroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Everyone is in: the person in the middle turns solid, their outline closing in on itself, and the two at the sides
// follow; they stay lit for a beat and open up again in the same order.
const css = `
.la-user-group .la-user-group__fx-solid { opacity: 0; }
.la-user-group .la-user-group__hollow-body { transform-box: view-box; transform-origin: 12px 22px; }
.la-user-group .la-user-group__hollow-head { transform-box: view-box; transform-origin: 12px 11px; }
.la-user-group .la-user-group__hollow-body-2 { transform-box: view-box; transform-origin: 5px 14px; }
.la-user-group .la-user-group__hollow-head-2 { transform-box: view-box; transform-origin: 6px 4px; }
.la-user-group .la-user-group__hollow-body-3 { transform-box: view-box; transform-origin: 19px 14px; }
.la-user-group .la-user-group__hollow-head-3 { transform-box: view-box; transform-origin: 18px 4px; }
.la-user-group:hover .la-user-group__fx-solid, .la-user-group.la-on .la-user-group__fx-solid { animation: la-user-group-fx-solid 0.94s both; }
.la-user-group:hover .la-user-group__hollow-body, .la-user-group.la-on .la-user-group__hollow-body { animation: la-user-group-hollow-body 0.94s both; }
.la-user-group:hover .la-user-group__hollow-head, .la-user-group.la-on .la-user-group__hollow-head { animation: la-user-group-hollow-head 0.94s both; }
.la-user-group:hover .la-user-group__hollow-body-2, .la-user-group.la-on .la-user-group__hollow-body-2 { animation: la-user-group-hollow-body-2 0.94s both; }
.la-user-group:hover .la-user-group__hollow-head-2, .la-user-group.la-on .la-user-group__hollow-head-2 { animation: la-user-group-hollow-head-2 0.94s both; }
.la-user-group:hover .la-user-group__hollow-body-3, .la-user-group.la-on .la-user-group__hollow-body-3 { animation: la-user-group-hollow-body-2 0.94s both; }
.la-user-group:hover .la-user-group__hollow-head-3, .la-user-group.la-on .la-user-group__hollow-head-3 { animation: la-user-group-hollow-head-2 0.94s both; }
@keyframes la-user-group-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  98.94% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-group-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.04%, 50% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  85.11%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-group-hollow-head {
  0% { transform: scale(0.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.04%, 50% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  85.11%, 99.89% { transform: scale(0.75); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-group-hollow-body-2 {
  0%, 13.83% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.87%, 63.83% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.94%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-group-hollow-head-2 {
  0%, 13.83% { transform: scale(0.63); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.87%, 63.83% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.94%, 99.89% { transform: scale(0.63); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-group .la-user-group__fx-solid, .la-user-group .la-user-group__hollow-body, .la-user-group .la-user-group__hollow-head, .la-user-group .la-user-group__hollow-body-2, .la-user-group .la-user-group__hollow-head-2, .la-user-group .la-user-group__hollow-body-3, .la-user-group .la-user-group__hollow-head-3 { animation: none !important; } }
`

export function UserGroupIcon({ size = 24, animate, className, ...props }: UserGroupIconProps) {
  const id = `la-user-group-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-group${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user-group__hollow-body" d="M17 23v-3a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v3z" />
            <circle className="la-user-group__hollow-head" cx="12" cy="11" r="3" />
            <path className="la-user-group__hollow-body-2" d="M7 10H4a2 2 0 0 0-2 2v3h5z" />
            <circle className="la-user-group__hollow-head-2" cx="6" cy="4" r="2" />
            <path className="la-user-group__hollow-body-3" d="M17 10h3a2 2 0 0 1 2 2v3h-5z" />
            <circle className="la-user-group__hollow-head-3" cx="18" cy="4" r="2" />
          </g>
        </mask>
      </defs>
      <path d="M17 21v-1a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v1" />
      <path d="M19 10h1a2 2 0 0 1 2 2v1" />
      <path d="M5 10H4a2 2 0 0 0-2 2v1" />
      <circle cx="12" cy="11" r="3" />
      <circle cx="18" cy="4" r="2" />
      <circle cx="6" cy="4" r="2" />
      <g className="la-user-group__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-user-group__fx-solid-body" d="M17 22v-2a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2z" />
        <circle className="la-user-group__fx-solid-head" cx="12" cy="11" r="3" />
        <path className="la-user-group__fx-solid-body-2" d="M6 10H4a2 2 0 0 0-2 2v2h4z" />
        <circle className="la-user-group__fx-solid-head-2" cx="6" cy="4" r="2" />
        <path className="la-user-group__fx-solid-body-3" d="M18 10h2a2 2 0 0 1 2 2v2h-4z" />
        <circle className="la-user-group__fx-solid-head-3" cx="18" cy="4" r="2" />
      </g>
    </svg>
  )
}

export default UserGroupIcon
