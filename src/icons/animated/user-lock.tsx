import { type SVGProps, useId } from 'react'

export interface UserLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Account locked: the shackle lifts and swings open, slams shut, and on the click the padlock and the person fill up
// solid; then the ink drains away again.
const css = `
.la-user-lock .la-user-lock__shackle { transform-box: view-box; transform-origin: 19px 16px; }
.la-user-lock .la-user-lock__fx-solid { opacity: 0; }
.la-user-lock .la-user-lock__fx-solid-level { transform: translateY(22px); }
.la-user-lock:hover .la-user-lock__shackle, .la-user-lock.la-on .la-user-lock__shackle { animation: la-user-lock-shackle .95s both; }
.la-user-lock:hover .la-user-lock__fx-solid, .la-user-lock.la-on .la-user-lock__fx-solid { animation: la-user-lock-fx-solid .95s steps(1, end) both; }
.la-user-lock:hover .la-user-lock__fx-solid-level, .la-user-lock.la-on .la-user-lock__fx-solid-level { animation: la-user-lock-fx-solid-level .95s both; }
@keyframes la-user-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.89%, 24.21% { transform: translateY(-1.5px) rotate(38deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.74%, 100% { transform: none; }
}
@keyframes la-user-lock-fx-solid {
  0% { opacity: 0; }
  34.74% { opacity: 1; }
  94.74% { opacity: 0; }
}
@keyframes la-user-lock-fx-solid-level {
  0%, 34.74% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  52.63%, 71.58% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-lock .la-user-lock__shackle, .la-user-lock .la-user-lock__fx-solid, .la-user-lock .la-user-lock__fx-solid-level { animation: none !important; } }
`

export function UserLockIcon({ size = 24, animate, className, ...props }: UserLockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-user-lock-level-${uid}`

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
        <clipPath id={levelId}>
          <rect className="la-user-lock__fx-solid-level" x="0" y="1" width="24" height="22" />
        </clipPath>
      </defs>
      <path className="la-user-lock__shackle" d="M19 16v-2a2 2 0 0 0-4 0v2" />
      <path d="M9.5 15H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <rect x="13" y="16" width="8" height="5" rx=".899" />
      <g className="la-user-lock__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
        <path className="la-user-lock__fx-solid-body" d="M9.5 15H7a4 4 0 0 0-4 4v2h6.5z" />
        <circle className="la-user-lock__fx-solid-head" cx="10" cy="7" r="4" />
        <rect className="la-user-lock__fx-solid-lock" x="13" y="16" width="8" height="5" rx=".899" />
      </g>
    </svg>
  )
}

export default UserLockIcon
