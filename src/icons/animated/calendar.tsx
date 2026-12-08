import type { SVGProps } from 'react'

export interface CalendarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tear-off calendar: a day's page is torn off: it peels down on the right while it is tugged (the pad gives a
// little), then rips free at its last corner and drops out of the frame, leaving the fresh page underneath.
const css = `
.la-calendar { overflow: visible; }
.la-calendar__pad { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar__fx-page { transform-box: view-box; transform-origin: 3px 9px; opacity: 0; }
.la-calendar:hover .la-calendar__pad, .la-calendar.la-on .la-calendar__pad { animation: la-calendar-tug .9s both; }
.la-calendar:hover .la-calendar__fx-page, .la-calendar.la-on .la-calendar__fx-page { animation: la-calendar-tear .9s both; }
@keyframes la-calendar-tear {
  0%, 0% { opacity: 0; transform: none; animation-timing-function: ease-in-out; }
  2% { opacity: 1; }
  17% { opacity: 1; transform: rotate(19deg); animation-timing-function: ease-in-out; }
  23% { opacity: 1; transform: rotate(16deg); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  44% { opacity: 1; transform: translate(-1px, 17px) rotate(34deg); }
  44.1%, 100% { opacity: 0; transform: translate(-1px, 17px) rotate(34deg); }
}
@keyframes la-calendar-tug {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  23% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar .la-calendar__pad, .la-calendar .la-calendar__fx-page { animation: none !important; } }
`

export function CalendarIcon({ size = 24, animate, className, ...props }: CalendarIconProps) {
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
      className={`la-calendar${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar__pad">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        {/* the day's page being torn off: an exact copy of the page below the header */}
        <path className="la-calendar__fx-page" d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </g>
    </svg>
  )
}

export default CalendarIcon
