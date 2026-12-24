import type { SVGProps } from 'react'

export interface UserRoundClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Waiting for them: the person's outline breaks up into dashes, and as the clock's hands sweep once round it is drawn
// in again, from the shoulders up and round the head, until they are there.
const css = `
.la-user-round-clock .la-user-round-clock__hands { transform-box: view-box; transform-origin: 17px 17px; }
.la-user-round-clock .la-user-round-clock__fx-body { opacity: 0; }
.la-user-round-clock .la-user-round-clock__fx-head { opacity: 0; }
.la-user-round-clock:hover .la-user-round-clock__hands, .la-user-round-clock.la-on .la-user-round-clock__hands { animation: la-user-round-clock-hands 1s both; }
.la-user-round-clock:hover .la-user-round-clock__shoulders, .la-user-round-clock.la-on .la-user-round-clock__shoulders { animation: la-user-round-clock-shoulders 1s both; }
.la-user-round-clock:hover .la-user-round-clock__head, .la-user-round-clock.la-on .la-user-round-clock__head { animation: la-user-round-clock-head 1s both; }
.la-user-round-clock:hover .la-user-round-clock__fx-body, .la-user-round-clock.la-on .la-user-round-clock__fx-body { animation: la-user-round-clock-fx-body 1s both; }
.la-user-round-clock:hover .la-user-round-clock__fx-head, .la-user-round-clock.la-on .la-user-round-clock__fx-head { animation: la-user-round-clock-fx-head 1s both; }
@keyframes la-user-round-clock-hands {
  0% { transform: none; animation-timing-function: steps(1, end); }
  13% { transform: rotate(-360deg); animation-timing-function: cubic-bezier(.35, .1, .65, .95); }
  88%, 100% { transform: none; }
}
@keyframes la-user-round-clock-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2% { stroke-width: 2; stroke-dasharray: 5 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 88% { stroke-width: 1.4; stroke-dasharray: 1.5 3.5; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-round-clock-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2% { stroke-width: 2; stroke-dasharray: 5.1 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 88% { stroke-width: 1.4; stroke-dasharray: 1.5 3.6; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-round-clock-fx-body {
  0%, 13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, .1, .8, .8); }
  34%, 88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-round-clock-fx-head {
  0%, 34% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  34.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.25, .3, .7, .9); }
  88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-clock .la-user-round-clock__hands, .la-user-round-clock .la-user-round-clock__shoulders, .la-user-round-clock .la-user-round-clock__head, .la-user-round-clock .la-user-round-clock__fx-body, .la-user-round-clock .la-user-round-clock__fx-head { animation: none !important; } }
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
      <path className="la-user-round-clock__hands" d="M17 15.5v1.7l1 .625" />
      <path className="la-user-round-clock__shoulders" d="M2 21a8 8 0 0 1 6.898-7.924" />
      <circle cx="17" cy="17" r="5" />
      <path className="la-user-round-clock__head" d="M8.987 12.897a5 5 0 1 1 6.008-4.673" />
      <path className="la-user-round-clock__fx-body" pathLength={1} d="M2 21a8 8 0 0 1 6.898-7.924" />
      <path className="la-user-round-clock__fx-head" pathLength={1} d="M8.987 12.897a5 5 0 1 1 6.008-4.673" />
    </svg>
  )
}

export default UserRoundClockIcon
