import { type SVGProps, useId } from 'react'

export interface CircleUserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Active profile: the person ducks down until just the top of the head shows, then comes back up filling solid, head
// first and the shoulders just behind; they stay lit for a beat and the ink drains back to the outline.
const css = `
.la-circle-user-round .la-circle-user-round__fx-solid { opacity: 0; }
.la-circle-user-round .la-circle-user-round__fx-solid-level { transform: translateY(22px); }
.la-circle-user-round:hover .la-circle-user-round__head, .la-circle-user-round.la-on .la-circle-user-round__head { animation: la-circle-user-round-head .95s both; }
.la-circle-user-round:hover .la-circle-user-round__shoulders, .la-circle-user-round.la-on .la-circle-user-round__shoulders { animation: la-circle-user-round-shoulders .95s both; }
.la-circle-user-round:hover .la-circle-user-round__fx-solid, .la-circle-user-round.la-on .la-circle-user-round__fx-solid { animation: la-circle-user-round-fx-solid .95s steps(1, end) both; }
.la-circle-user-round:hover .la-circle-user-round__fx-solid-level, .la-circle-user-round.la-on .la-circle-user-round__fx-solid-level { animation: la-circle-user-round-fx-solid-level .95s both; }
@keyframes la-circle-user-round-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 21.05% { transform: translateY(8.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.47%, 100% { transform: none; }
}
@keyframes la-circle-user-round-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.89%, 26.32% { transform: translateY(8.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  58.95%, 100% { transform: none; }
}
@keyframes la-circle-user-round-fx-solid {
  0% { opacity: 0; }
  15.79% { opacity: 1; }
  91.58% { opacity: 0; }
}
@keyframes la-circle-user-round-fx-solid-level {
  0%, 15.79% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  52.63%, 69.47% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  91.58%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-user-round .la-circle-user-round__head, .la-circle-user-round .la-circle-user-round__shoulders, .la-circle-user-round .la-circle-user-round__fx-solid, .la-circle-user-round .la-circle-user-round__fx-solid-level { animation: none !important; } }
`

export function CircleUserRoundIcon({ size = 24, animate, className, ...props }: CircleUserRoundIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-circle-user-round-floor-${uid}`
  const levelId = `la-circle-user-round-level-${uid}`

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
      className={`la-circle-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floorId}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <clipPath id={levelId}>
          <rect className="la-circle-user-round__fx-solid-level" x="0" y="0" width="24" height="24" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g clipPath={`url(#${floorId})`}>
        <path className="la-circle-user-round__shoulders" d="M17.925 20.056a6 6 0 0 0-11.851.001" />
        <circle className="la-circle-user-round__head" cx="12" cy="11" r="4" />
        <g className="la-circle-user-round__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
          <g className="la-circle-user-round__shoulders">
            <path className="la-circle-user-round__fx-solid-body" d="M17.925 20.056a6 6 0 0 0-11.851.001V23h11.851z" />
          </g>
          <g className="la-circle-user-round__head">
            <circle className="la-circle-user-round__fx-solid-head" cx="12" cy="11" r="4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CircleUserRoundIcon
