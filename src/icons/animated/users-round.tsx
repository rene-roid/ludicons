import { type SVGProps, useId } from 'react'

export interface UsersRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The team is active: the front person ducks down until just the top of the head shows and comes back up filling
// solid, head first and the shoulders just behind; the second does the same a beat later, behind them. They stay lit
// together, then the ink drains back to the outlines.
const css = `
.la-users-round .la-users-round__fx-solid { opacity: 0; }
.la-users-round .la-users-round__fx-solid-level { transform: translateY(22px); }
.la-users-round:hover .la-users-round__head, .la-users-round.la-on .la-users-round__head { animation: la-users-round-head .95s both; }
.la-users-round:hover .la-users-round__shoulders, .la-users-round.la-on .la-users-round__shoulders { animation: la-users-round-shoulders .95s both; }
.la-users-round:hover .la-users-round__second, .la-users-round.la-on .la-users-round__second { animation: la-users-round-second .95s both; }
.la-users-round:hover .la-users-round__fx-solid, .la-users-round.la-on .la-users-round__fx-solid { animation: la-users-round-fx-solid .95s steps(1, end) both; }
.la-users-round:hover .la-users-round__fx-solid-level, .la-users-round.la-on .la-users-round__fx-solid-level { animation: la-users-round-fx-solid-level .95s both; }
@keyframes la-users-round-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 21.05% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.47%, 100% { transform: none; }
}
@keyframes la-users-round-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 26.32% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-users-round-second {
  0%, 8.42% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  27.37%, 31.58% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  64.21%, 100% { transform: none; }
}
@keyframes la-users-round-fx-solid {
  0% { opacity: 0; }
  15.79% { opacity: 1; }
  91.58% { opacity: 0; }
}
@keyframes la-users-round-fx-solid-level {
  0%, 15.79% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  58.95%, 72.63% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  91.58%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-users-round .la-users-round__head, .la-users-round .la-users-round__shoulders, .la-users-round .la-users-round__second, .la-users-round .la-users-round__fx-solid, .la-users-round .la-users-round__fx-solid-level { animation: none !important; } }
`

export function UsersRoundIcon({ size = 24, animate, className, ...props }: UsersRoundIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-users-round-floor-${uid}`
  const levelId = `la-users-round-level-${uid}`
  const behindId = `la-users-round-behind-${uid}`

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
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
        <clipPath id={levelId}>
          <rect className="la-users-round__fx-solid-level" x="0" y="0" width="24" height="24" />
        </clipPath>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="#000" strokeWidth={3.6}>
            <path className="la-users-round__shoulders" d="M18 21a8 8 0 0 0-16 0z" />
            <circle className="la-users-round__head" cx="10" cy="8" r="5" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${floorId})`}>
        <path className="la-users-round__shoulders" d="M18 21a8 8 0 0 0-16 0" />
        <circle className="la-users-round__head" cx="10" cy="8" r="5" />
        <g mask={`url(#${behindId})`}>
          <g className="la-users-round__second">
            <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
          </g>
        </g>
        <g className="la-users-round__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
          <g className="la-users-round__shoulders">
            <path className="la-users-round__fx-solid-body" d="M18 21a8 8 0 0 0-16 0z" />
          </g>
          <g className="la-users-round__head">
            <circle className="la-users-round__fx-solid-head" cx="10" cy="8" r="5" />
          </g>
          <g mask={`url(#${behindId})`}>
            <g className="la-users-round__second">
              <path className="la-users-round__fx-solid-second" d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3A8.7 8.7 0 0 1 18 12c1.6 1.7 3 4.6 3 8z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default UsersRoundIcon
