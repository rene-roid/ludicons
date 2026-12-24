import { type SVGProps, useId } from 'react'

export interface CircleUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Active profile: the person ducks down until just the top of the head shows, then comes back up filling solid, head
// first and the shoulders just behind; they stay lit for a beat and the ink drains back to the outline.
const css = `
.la-circle-user .la-circle-user__fx-solid { opacity: 0; }
.la-circle-user .la-circle-user__fx-solid-level { transform: translateY(22px); }
.la-circle-user:hover .la-circle-user__head, .la-circle-user.la-on .la-circle-user__head { animation: la-circle-user-head .95s both; }
.la-circle-user:hover .la-circle-user__shoulders, .la-circle-user.la-on .la-circle-user__shoulders { animation: la-circle-user-shoulders .95s both; }
.la-circle-user:hover .la-circle-user__fx-solid, .la-circle-user.la-on .la-circle-user__fx-solid { animation: la-circle-user-fx-solid .95s steps(1, end) both; }
.la-circle-user:hover .la-circle-user__fx-solid-level, .la-circle-user.la-on .la-circle-user__fx-solid-level { animation: la-circle-user-fx-solid-level .95s both; }
@keyframes la-circle-user-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 21.05% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.47%, 100% { transform: none; }
}
@keyframes la-circle-user-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 26.32% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-circle-user-fx-solid {
  0% { opacity: 0; }
  15.79% { opacity: 1; }
  91.58% { opacity: 0; }
}
@keyframes la-circle-user-fx-solid-level {
  0%, 15.79% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  52.63%, 69.47% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  91.58%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-user .la-circle-user__head, .la-circle-user .la-circle-user__shoulders, .la-circle-user .la-circle-user__fx-solid, .la-circle-user .la-circle-user__fx-solid-level { animation: none !important; } }
`

export function CircleUserIcon({ size = 24, animate, className, ...props }: CircleUserIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-circle-user-floor-${uid}`
  const levelId = `la-circle-user-level-${uid}`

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
      className={`la-circle-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floorId}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <clipPath id={levelId}>
          <rect className="la-circle-user__fx-solid-level" x="0" y="0" width="24" height="24" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g clipPath={`url(#${floorId})`}>
        <path className="la-circle-user__shoulders" d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
        <circle className="la-circle-user__head" cx="12" cy="10" r="3" />
        <g className="la-circle-user__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
          <g className="la-circle-user__shoulders">
            <path className="la-circle-user__fx-solid-body" d="M7 22v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3z" />
          </g>
          <g className="la-circle-user__head">
            <circle className="la-circle-user__fx-solid-head" cx="12" cy="10" r="3" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CircleUserIcon
