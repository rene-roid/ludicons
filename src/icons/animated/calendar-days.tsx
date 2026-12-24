import { type SVGProps } from 'react'

export interface CalendarDaysIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The days go by: one after another, row by row, each day swells into a fat dot, and in the same order they shrink
// back.
const css = `
.la-calendar-days:hover .la-calendar-days__day-1, .la-calendar-days.la-on .la-calendar-days__day-1 { animation: la-calendar-days-day-1 1s both; }
.la-calendar-days:hover .la-calendar-days__day-2, .la-calendar-days.la-on .la-calendar-days__day-2 { animation: la-calendar-days-day-2 1s both; }
.la-calendar-days:hover .la-calendar-days__day-3, .la-calendar-days.la-on .la-calendar-days__day-3 { animation: la-calendar-days-day-3 1s both; }
.la-calendar-days:hover .la-calendar-days__day-4, .la-calendar-days.la-on .la-calendar-days__day-4 { animation: la-calendar-days-day-4 1s both; }
.la-calendar-days:hover .la-calendar-days__day-5, .la-calendar-days.la-on .la-calendar-days__day-5 { animation: la-calendar-days-day-5 1s both; }
.la-calendar-days:hover .la-calendar-days__day-6, .la-calendar-days.la-on .la-calendar-days__day-6 { animation: la-calendar-days-day-6 1s both; }
@keyframes la-calendar-days-day-1 {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 54% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74%, 100% { stroke-width: 2; }
}
@keyframes la-calendar-days-day-2 {
  0%, 7.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.5%, 59% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79%, 100% { stroke-width: 2; }
}
@keyframes la-calendar-days-day-3 {
  0%, 15% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 64% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { stroke-width: 2; }
}
@keyframes la-calendar-days-day-4 {
  0%, 22.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.5%, 69% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { stroke-width: 2; }
}
@keyframes la-calendar-days-day-5 {
  0%, 30% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 74% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { stroke-width: 2; }
}
@keyframes la-calendar-days-day-6 {
  0%, 37.5% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.5%, 79% { stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-days .la-calendar-days__day-1, .la-calendar-days .la-calendar-days__day-2, .la-calendar-days .la-calendar-days__day-3, .la-calendar-days .la-calendar-days__day-4, .la-calendar-days .la-calendar-days__day-5, .la-calendar-days .la-calendar-days__day-6 { animation: none !important; } }
`

export function CalendarDaysIcon({ size = 24, animate, className, ...props }: CalendarDaysIconProps) {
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
      className={`la-calendar-days${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path className="la-calendar-days__day-1" d="M8 13h.01" />
      <path className="la-calendar-days__day-2" d="M12 13h.01" />
      <path className="la-calendar-days__day-3" d="M16 13h.01" />
      <path className="la-calendar-days__day-4" d="M8 17h.01" />
      <path className="la-calendar-days__day-5" d="M12 17h.01" />
      <path className="la-calendar-days__day-6" d="M16 17h.01" />
    </svg>
  )
}

export default CalendarDaysIcon
