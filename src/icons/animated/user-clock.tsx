import type { SVGProps } from 'react'

export interface UserClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Waiting for them: the person's outline breaks up into dashes, and as the clock's hands sweep once round it is drawn
// in again, from the shoulders up and round the head, until they are there.
const css = `
.la-user-clock .la-user-clock__hands { transform-box: view-box; transform-origin: 17px 17px; }
.la-user-clock .la-user-clock__fx-body { opacity: 0; }
.la-user-clock .la-user-clock__fx-head { opacity: 0; }
.la-user-clock:hover .la-user-clock__hands, .la-user-clock.la-on .la-user-clock__hands { animation: la-user-clock-hands 1s both; }
.la-user-clock:hover .la-user-clock__shoulders, .la-user-clock.la-on .la-user-clock__shoulders { animation: la-user-clock-shoulders 1s both; }
.la-user-clock:hover .la-user-clock__head, .la-user-clock.la-on .la-user-clock__head { animation: la-user-clock-head 1s both; }
.la-user-clock:hover .la-user-clock__fx-body, .la-user-clock.la-on .la-user-clock__fx-body { animation: la-user-clock-fx-body 1s both; }
.la-user-clock:hover .la-user-clock__fx-head, .la-user-clock.la-on .la-user-clock__fx-head { animation: la-user-clock-fx-head 1s both; }
@keyframes la-user-clock-hands {
  0% { transform: none; animation-timing-function: steps(1, end); }
  13% { transform: rotate(-360deg); animation-timing-function: cubic-bezier(.35, .1, .65, .95); }
  88%, 100% { transform: none; }
}
@keyframes la-user-clock-shoulders {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2% { stroke-width: 2; stroke-dasharray: 4.79 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 88% { stroke-width: 1.4; stroke-dasharray: 1.2 3.59; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-clock-head {
  0% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2% { stroke-width: 2; stroke-dasharray: 5.026 0; stroke-dashoffset: -1.256; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 88% { stroke-width: 1.4; stroke-dasharray: 1.4 3.626; stroke-dashoffset: -3.069; animation-timing-function: steps(1, end); }
  88.1%, 100% { stroke-width: 2; stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-user-clock-fx-body {
  0%, 13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, .1, .8, .8); }
  34%, 88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-user-clock-fx-head {
  0%, 34% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  34.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.25, .3, .7, .9); }
  88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-clock .la-user-clock__hands, .la-user-clock .la-user-clock__shoulders, .la-user-clock .la-user-clock__head, .la-user-clock .la-user-clock__fx-body, .la-user-clock .la-user-clock__fx-head { animation: none !important; } }
`

export function UserClockIcon({ size = 24, animate, className, ...props }: UserClockIconProps) {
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
      className={`la-user-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-clock__hands" d="M17 15.5v1.7l1 .625" />
      <path className="la-user-clock__shoulders" d="M8.5 15H6a4 4 0 0 0-4 4v2" />
      <circle cx="17" cy="17" r="5" />
      <circle className="la-user-clock__head" cx="9" cy="7" r="4" />
      <path className="la-user-clock__fx-body" pathLength={1} d="M8.5 15H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-clock__fx-head" pathLength={1} cx="9" cy="7" r="4" transform="rotate(90 9 7)" />
    </svg>
  )
}

export default UserClockIcon
