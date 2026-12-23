import type { SVGProps } from 'react'

export interface UserRoundClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Kept waiting: the clock's hands race round, the long one twice while the short one goes round once, and the person
// nods off, the head sinking slowly to one side; the hands stop and they jerk awake. Lucide draws both hands as one
// path, so it is hidden while two __fx stand-ins do the turning.
const css = `
.la-user-round-clock .la-user-round-clock__fx-minute, .la-user-round-clock .la-user-round-clock__fx-hour { opacity: 0; }
.la-user-round-clock .la-user-round-clock__fx-minute { transform-box: view-box; transform-origin: 17px 17.2px; }
.la-user-round-clock .la-user-round-clock__fx-hour { transform-box: view-box; transform-origin: 17px 17.2px; }
.la-user-round-clock .la-user-round-clock__head { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-round-clock .la-user-round-clock__body { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-round-clock:hover .la-user-round-clock__hands, .la-user-round-clock.la-on .la-user-round-clock__hands { animation: la-user-round-clock-hide 1.3s both; }
.la-user-round-clock:hover .la-user-round-clock__fx-minute, .la-user-round-clock.la-on .la-user-round-clock__fx-minute { animation: la-user-round-clock-minute 1.3s both; }
.la-user-round-clock:hover .la-user-round-clock__fx-hour, .la-user-round-clock.la-on .la-user-round-clock__fx-hour { animation: la-user-round-clock-hour 1.3s both; }
.la-user-round-clock:hover .la-user-round-clock__head, .la-user-round-clock.la-on .la-user-round-clock__head { animation: la-user-round-clock-doze 1.3s both; }
.la-user-round-clock:hover .la-user-round-clock__body, .la-user-round-clock.la-on .la-user-round-clock__body { animation: la-user-round-clock-sag 1.3s both; }
@keyframes la-user-round-clock-hide {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; }
}
@keyframes la-user-round-clock-minute {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72% { opacity: 1; transform: rotate(720deg); }
  72.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-user-round-clock-hour {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72% { opacity: 1; transform: rotate(360deg); }
  72.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@keyframes la-user-round-clock-doze {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  60%, 72% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-user-round-clock-sag {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  60%, 72% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-clock .la-user-round-clock__hands, .la-user-round-clock .la-user-round-clock__fx-minute, .la-user-round-clock .la-user-round-clock__fx-hour, .la-user-round-clock .la-user-round-clock__head, .la-user-round-clock .la-user-round-clock__body { animation: none !important; } }
`

export function UserRoundClockIcon({ size = 24, animate, className, ...props }: UserRoundClockIconProps) {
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
      className={`la-user-round-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-round-clock__body" d="M2 21a8 8 0 0 1 6.898-7.924" />
      <path className="la-user-round-clock__head" d="M8.987 12.897a5 5 0 1 1 6.008-4.673" />
      <circle cx="17" cy="17" r="5" />
      <path className="la-user-round-clock__hands" d="M17 15.5v1.7l1 .625" />
      <path className="la-user-round-clock__fx-minute" d="M17 17.2v-1.7" />
      <path className="la-user-round-clock__fx-hour" d="m17 17.2 1 .625" />
    </svg>
  )
}

export default UserRoundClockIcon
