import { type SVGProps, useId } from 'react'

export interface UserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected: the outline closes in on itself until the person is a solid avatar, shoulders first and the head just
// behind, stays lit for a beat and opens up again the same way.
const css = `
.la-user .la-user__fx-solid { opacity: 0; }
.la-user .la-user__hollow-body { transform-box: view-box; transform-origin: 12px 22px; }
.la-user .la-user__hollow-head { transform-box: view-box; transform-origin: 12px 7px; }
.la-user:hover .la-user__fx-solid, .la-user.la-on .la-user__fx-solid { animation: la-user-fx-solid 0.88s both; }
.la-user:hover .la-user__hollow-body, .la-user.la-on .la-user__hollow-body { animation: la-user-hollow-body 0.88s both; }
.la-user:hover .la-user__hollow-head, .la-user.la-on .la-user__hollow-head { animation: la-user-hollow-head 0.88s both; }
@keyframes la-user-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  98.86% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.36%, 53.41% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90.91%, 99.89% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-hollow-head {
  0%, 7.95% { transform: scale(0.81); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.32%, 61.36% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.86%, 99.89% { transform: scale(0.81); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user .la-user__fx-solid, .la-user .la-user__hollow-body, .la-user .la-user__hollow-head { animation: none !important; } }
`

export function UserIcon({ size = 24, animate, className, ...props }: UserIconProps) {
  const id = `la-user-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user__hollow-body" d="M19 23v-4a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v4z" />
            <circle className="la-user__hollow-head" cx="12" cy="7" r="4" />
          </g>
        </mask>
      </defs>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
      <g className="la-user__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-user__fx-solid-body" d="M19 22v-3a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v3z" />
        <circle className="la-user__fx-solid-head" cx="12" cy="7" r="4" />
      </g>
    </svg>
  )
}

export default UserIcon
