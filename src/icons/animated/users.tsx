import { type SVGProps, useId } from 'react'

export interface UsersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected together: the outline of the person in front closes in on itself into a solid avatar, and the one behind
// follows; they stay lit for a beat and open up again in the same order.
const css = `
.la-users .la-users__fx-solid { opacity: 0; }
.la-users .la-users__hollow-body { transform-box: view-box; transform-origin: 9px 22px; }
.la-users .la-users__hollow-head { transform-box: view-box; transform-origin: 9px 7px; }
.la-users .la-users__hollow-body-2 { transform-box: view-box; transform-origin: 20.6px 22px; }
.la-users .la-users__hollow-head-2 { transform-box: view-box; transform-origin: 16.8px 7px; }
.la-users:hover .la-users__fx-solid, .la-users.la-on .la-users__fx-solid { animation: la-users-fx-solid 0.95s both; }
.la-users:hover .la-users__hollow-body, .la-users.la-on .la-users__hollow-body { animation: la-users-hollow-body 0.95s both; }
.la-users:hover .la-users__hollow-head, .la-users.la-on .la-users__hollow-head { animation: la-users-hollow-head 0.95s both; }
.la-users:hover .la-users__hollow-body-2, .la-users.la-on .la-users__hollow-body-2 { animation: la-users-hollow-body-2 0.95s both; }
.la-users:hover .la-users__hollow-head-2, .la-users.la-on .la-users__hollow-head-2 { animation: la-users-hollow-head-2 0.95s both; }
@keyframes la-users-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  98.95% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-users-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.68%, 49.47% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84.21%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-users-hollow-head {
  0%, 7.37% { transform: scale(0.81); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.05%, 56.84% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  91.58%, 99.89% { transform: scale(0.81); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-users-hollow-body-2 {
  0%, 7.37% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.05%, 56.84% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  91.58%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-users-hollow-head-2 {
  0%, 14.74% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48.42%, 64.21% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.95%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-users .la-users__fx-solid, .la-users .la-users__hollow-body, .la-users .la-users__hollow-head, .la-users .la-users__hollow-body-2, .la-users .la-users__hollow-head-2 { animation: none !important; } }
`

export function UsersIcon({ size = 24, animate, className, ...props }: UsersIconProps) {
  const id = `la-users-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-users${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-users__hollow-body" d="M16 23v-4a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v4z" />
            <circle className="la-users__hollow-head" cx="9" cy="7" r="4" />
            <path className="la-users__hollow-body-2" d="M22 23v-4a4 4 0 0 0-3-3.87H18V23z" />
            <path className="la-users__hollow-head-2" d="M16 3.128a4 4 0 0 1 0 7.744h-1V3.128z" />
          </g>
        </mask>
      </defs>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <circle cx="9" cy="7" r="4" />
      <g className="la-users__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-users__fx-solid-body" d="M16 22v-3a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v3z" />
        <circle className="la-users__fx-solid-head" cx="9" cy="7" r="4" />
        <path className="la-users__fx-solid-body-2" d="M22 22v-3a4 4 0 0 0-3-3.87Q20 17 20 22z" />
        <path className="la-users__fx-solid-head-2" d="M16 3.128a4 4 0 0 1 0 7.744A8 8 0 0 0 16 3.128z" />
      </g>
    </svg>
  )
}

export default UsersIcon
