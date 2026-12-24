import { type SVGProps, useId } from 'react'

export interface UsersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The team is active: the front person ducks down until just the top of the head shows and comes back up filling
// solid, head first and the shoulders just behind; the second does the same a beat later, behind them. They stay lit
// together, then the ink drains back to the outlines.
const css = `
.la-users .la-users__fx-solid { opacity: 0; }
.la-users .la-users__fx-solid-level { transform: translateY(22px); }
.la-users:hover .la-users__head, .la-users.la-on .la-users__head { animation: la-users-head .95s both; }
.la-users:hover .la-users__shoulders, .la-users.la-on .la-users__shoulders { animation: la-users-shoulders .95s both; }
.la-users:hover .la-users__second, .la-users.la-on .la-users__second { animation: la-users-second .95s both; }
.la-users:hover .la-users__fx-solid, .la-users.la-on .la-users__fx-solid { animation: la-users-fx-solid .95s steps(1, end) both; }
.la-users:hover .la-users__fx-solid-level, .la-users.la-on .la-users__fx-solid-level { animation: la-users-fx-solid-level .95s both; }
@keyframes la-users-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 21.05% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.47%, 100% { transform: none; }
}
@keyframes la-users-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 26.32% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-users-second {
  0%, 8.42% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  27.37%, 31.58% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  64.21%, 100% { transform: none; }
}
@keyframes la-users-fx-solid {
  0% { opacity: 0; }
  15.79% { opacity: 1; }
  91.58% { opacity: 0; }
}
@keyframes la-users-fx-solid-level {
  0%, 15.79% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  58.95%, 72.63% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  91.58%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-users .la-users__head, .la-users .la-users__shoulders, .la-users .la-users__second, .la-users .la-users__fx-solid, .la-users .la-users__fx-solid-level { animation: none !important; } }
`

export function UsersIcon({ size = 24, animate, className, ...props }: UsersIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-users-floor-${uid}`
  const levelId = `la-users-level-${uid}`
  const behindId = `la-users-behind-${uid}`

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
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
        <clipPath id={levelId}>
          <rect className="la-users__fx-solid-level" x="0" y="0" width="24" height="24" />
        </clipPath>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="#000" strokeWidth={3.6}>
            <path className="la-users__shoulders" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2z" />
            <circle className="la-users__head" cx="9" cy="7" r="4" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${floorId})`}>
        <path className="la-users__shoulders" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle className="la-users__head" cx="9" cy="7" r="4" />
        <g mask={`url(#${behindId})`}>
          <g className="la-users__second">
            <path d="M16 3.128a4 4 0 0 1 0 7.744" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          </g>
        </g>
        <g className="la-users__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
          <g className="la-users__shoulders">
            <path className="la-users__fx-solid-body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2z" />
          </g>
          <g className="la-users__head">
            <circle className="la-users__fx-solid-head" cx="9" cy="7" r="4" />
          </g>
          <g mask={`url(#${behindId})`}>
            <g className="la-users__second">
              <path className="la-users__fx-solid-second" d="M16 3.128a4 4 0 0 1 0 7.744A8 8 0 0 0 16 3.128zM22 21v-2a4 4 0 0 0-3-3.87Q20 17 20 21z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default UsersIcon
