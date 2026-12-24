import { type SVGProps, useId } from 'react'

export interface UserLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Account locked: the shackle lifts and swings open, clicks shut, and on the click the outlines of the padlock and the
// person close in on themselves until both are solid; then they open up again.
const css = `
.la-user-lock .la-user-lock__shackle { transform-box: view-box; transform-origin: 19px 16px; }
.la-user-lock .la-user-lock__fx-solid { opacity: 0; }
.la-user-lock .la-user-lock__hollow-lock { transform-box: view-box; transform-origin: 17px 18.5px; }
.la-user-lock .la-user-lock__hollow-body { transform-box: view-box; transform-origin: 7px 22px; }
.la-user-lock .la-user-lock__hollow-head { transform-box: view-box; transform-origin: 10px 7px; }
.la-user-lock:hover .la-user-lock__shackle, .la-user-lock.la-on .la-user-lock__shackle { animation: la-user-lock-shackle 1.05s both; }
.la-user-lock:hover .la-user-lock__fx-solid, .la-user-lock.la-on .la-user-lock__fx-solid { animation: la-user-lock-fx-solid 1.05s both; }
.la-user-lock:hover .la-user-lock__hollow-lock, .la-user-lock.la-on .la-user-lock__hollow-lock { animation: la-user-lock-hollow-lock 1.05s both; }
.la-user-lock:hover .la-user-lock__hollow-body, .la-user-lock.la-on .la-user-lock__hollow-body { animation: la-user-lock-hollow-body 1.05s both; }
.la-user-lock:hover .la-user-lock__hollow-head, .la-user-lock.la-on .la-user-lock__hollow-head { animation: la-user-lock-hollow-head 1.05s both; }
@keyframes la-user-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  17.14%, 21.9% { transform: translateY(-1.5px) rotate(38deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  33.33%, 100% { transform: none; }
}
@keyframes la-user-lock-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.43% { opacity: 1; animation-timing-function: steps(1, end); }
  99.05% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-lock-hollow-lock {
  0%, 31.43% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.52%, 64.76% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88.57%, 99.9% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-lock-hollow-body {
  0%, 31.43% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.33%, 66.67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  93.33%, 99.9% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-lock-hollow-head {
  0%, 37.14% { transform: scale(0.81); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.05%, 72.38% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.05%, 99.9% { transform: scale(0.81); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-lock .la-user-lock__shackle, .la-user-lock .la-user-lock__fx-solid, .la-user-lock .la-user-lock__hollow-lock, .la-user-lock .la-user-lock__hollow-body, .la-user-lock .la-user-lock__hollow-head { animation: none !important; } }
`

export function UserLockIcon({ size = 24, animate, className, ...props }: UserLockIconProps) {
  const id = `la-user-lock-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <rect className="la-user-lock__hollow-lock" x="13" y="16" width="8" height="5" rx=".899" />
            <path className="la-user-lock__hollow-body" d="M12 15H7a4 4 0 0 0-4 4v4h9z" />
            <circle className="la-user-lock__hollow-head" cx="10" cy="7" r="4" />
          </g>
        </mask>
      </defs>
      <path className="la-user-lock__shackle" d="M19 16v-2a2 2 0 0 0-4 0v2" />
      <path d="M9.5 15H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <rect x="13" y="16" width="8" height="5" rx=".899" />
      <g className="la-user-lock__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <rect className="la-user-lock__fx-solid-lock" x="13" y="16" width="8" height="5" rx=".899" />
        <path className="la-user-lock__fx-solid-body" d="M10.4 15H7a4 4 0 0 0-4 4v3h7.4z" />
        <circle className="la-user-lock__fx-solid-head" cx="10" cy="7" r="4" />
      </g>
    </svg>
  )
}

export default UserLockIcon
