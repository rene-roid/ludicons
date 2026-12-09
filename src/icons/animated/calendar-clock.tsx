import type { SVGProps } from 'react'

export interface CalendarClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the clock's hand is wound back, then whirls twice round the dial, clockwise, braking
// into its place.
const css = `
.la-calendar-clock__hand { transform-box: view-box; transform-origin: 17px 17px; }
.la-calendar-clock:hover .la-calendar-clock__hand, .la-calendar-clock.la-on .la-calendar-clock__hand { animation: la-calendar-clock-whirl 1.1s both; }
@keyframes la-calendar-clock-whirl {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-45deg); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  80% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  81%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-clock .la-calendar-clock__hand { animation: none !important; } }
`

export function CalendarClockIcon({ size = 24, animate, className, ...props }: CalendarClockIconProps) {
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
      <path d="M16 2v3" />
      <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935" />
      <path d="M3 9h9.873" />
      <path d="M8 2v3" />
      <circle cx="17" cy="17" r="5" />
      <path className="la-calendar-clock__hand" d="M17 15.5v1.7l1 .625" />
    </svg>
  )
}

export default CalendarClockIcon
