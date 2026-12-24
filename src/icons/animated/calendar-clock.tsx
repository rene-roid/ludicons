import { type SVGProps, useId } from 'react'

export interface CalendarClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day goes by: the long hand of the clock runs round twice and the short one once, and on the way the page is turned
// up over the rings to the next day.
const css = `
.la-calendar-clock .la-calendar-clock__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-clock .la-calendar-clock__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-clock .la-calendar-clock__fx-long, .la-calendar-clock .la-calendar-clock__fx-short { opacity: 0; transform-box: view-box; transform-origin: 17px 17.2px; }
.la-calendar-clock:hover .la-calendar-clock__page, .la-calendar-clock.la-on .la-calendar-clock__page { animation: la-calendar-clock-page 0.95s both; }
.la-calendar-clock:hover .la-calendar-clock__head, .la-calendar-clock.la-on .la-calendar-clock__head { animation: la-calendar-clock-head 0.95s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-leaf, .la-calendar-clock.la-on .la-calendar-clock__fx-leaf { animation: la-calendar-clock-fx-leaf 0.95s both; }
.la-calendar-clock:hover .la-calendar-clock__hands, .la-calendar-clock.la-on .la-calendar-clock__hands { animation: la-calendar-clock-hands 0.95s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-long, .la-calendar-clock.la-on .la-calendar-clock__fx-long { animation: la-calendar-clock-fx-long 0.95s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-short, .la-calendar-clock.la-on .la-calendar-clock__fx-short { animation: la-calendar-clock-fx-short 0.95s both; }
@keyframes la-calendar-clock-page {
  0%, 61.05% { transform: none; animation-timing-function: ease-out; }
  66.32% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  85.26%, 100% { transform: none; }
}
@keyframes la-calendar-clock-head {
  0%, 21.05% { transform: none; animation-timing-function: ease-out; }
  35.45% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  61.05% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  61.16%, 100% { transform: none; }
}
@keyframes la-calendar-clock-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  23.16% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  35.45% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  61.05% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  62.11%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-clock-hands {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  90.53%, 100% { opacity: 1; }
}
@keyframes la-calendar-clock-fx-long {
  0% { opacity: 1; transform: none; stroke-dasharray: .7 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26% { opacity: 1; transform: rotate(360deg); stroke-dasharray: 1.02 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.53% { opacity: 1; transform: rotate(720deg); stroke-dasharray: .7 2; animation-timing-function: steps(1, end); }
  90.63%, 100% { opacity: 0; transform: none; stroke-dasharray: .7 2; }
}
@keyframes la-calendar-clock-fx-short {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.53% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  90.63%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-clock .la-calendar-clock__page, .la-calendar-clock .la-calendar-clock__head, .la-calendar-clock .la-calendar-clock__fx-leaf, .la-calendar-clock .la-calendar-clock__hands, .la-calendar-clock .la-calendar-clock__fx-long, .la-calendar-clock .la-calendar-clock__fx-short { animation: none !important; } }
`

export function CalendarClockIcon({ size = 24, animate, className, ...props }: CalendarClockIconProps) {
  const id = `la-calendar-clock-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-calendar-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-beside`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h13.87v24H0z" />
          <circle cx="17" cy="17" r="7.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-calendar-clock__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935" />
        <path className="la-calendar-clock__head" d="M3 9h9.873" />
        <g mask={`url(#${id}-beside)`}>
          <path className="la-calendar-clock__fx-leaf" d="M3.5 21h17" />
        </g>
      </g>
      <circle cx="17" cy="17" r="5" />
      <path className="la-calendar-clock__hands" d="M17 15.5v1.7l1 .625" />
      <path className="la-calendar-clock__fx-long" pathLength={1} d="M17 17.2v-2.43" />
      <path className="la-calendar-clock__fx-short" d="M17 17.2l1 .625" />
    </svg>
  )
}

export default CalendarClockIcon
