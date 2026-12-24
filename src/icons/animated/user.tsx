import { type SVGProps, useId } from 'react'

export interface UserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed in: the person ducks down until just the top of the head shows, then comes back up filling solid, head first
// and the shoulders just behind; they stay lit for a beat and the ink drains back to the outline.
const css = `
.la-user .la-user__fx-solid { opacity: 0; }
.la-user .la-user__fx-solid-level { transform: translateY(22px); }
.la-user:hover .la-user__head, .la-user.la-on .la-user__head { animation: la-user-head .95s both; }
.la-user:hover .la-user__shoulders, .la-user.la-on .la-user__shoulders { animation: la-user-shoulders .95s both; }
.la-user:hover .la-user__fx-solid, .la-user.la-on .la-user__fx-solid { animation: la-user-fx-solid .95s steps(1, end) both; }
.la-user:hover .la-user__fx-solid-level, .la-user.la-on .la-user__fx-solid-level { animation: la-user-fx-solid-level .95s both; }
@keyframes la-user-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 21.05% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.47%, 100% { transform: none; }
}
@keyframes la-user-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 26.32% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-user-fx-solid {
  0% { opacity: 0; }
  15.79% { opacity: 1; }
  91.58% { opacity: 0; }
}
@keyframes la-user-fx-solid-level {
  0%, 15.79% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  52.63%, 69.47% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  91.58%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user .la-user__head, .la-user .la-user__shoulders, .la-user .la-user__fx-solid, .la-user .la-user__fx-solid-level { animation: none !important; } }
`

export function UserIcon({ size = 24, animate, className, ...props }: UserIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-floor-${uid}`
  const levelId = `la-user-level-${uid}`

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
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
        <clipPath id={levelId}>
          <rect className="la-user__fx-solid-level" x="0" y="0" width="24" height="24" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${floorId})`}>
        <path className="la-user__shoulders" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle className="la-user__head" cx="12" cy="7" r="4" />
        <g className="la-user__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
          <g className="la-user__shoulders">
            <path className="la-user__fx-solid-body" d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2z" />
          </g>
          <g className="la-user__head">
            <circle className="la-user__fx-solid-head" cx="12" cy="7" r="4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default UserIcon
