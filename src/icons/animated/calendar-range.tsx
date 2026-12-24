import type { SVGProps } from 'react'

export interface CalendarRangeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking a date range: the old selection snaps back to its first day, then a finger presses the calendar down on that
// day and drags: the range runs out to the end of the first week, wraps into the next and runs on to its last day,
// where the finger lets go and the calendar comes back up. The first day never disappears.
const css = `
.la-calendar-range:hover .la-calendar-range__cal, .la-calendar-range.la-on .la-calendar-range__cal { animation: la-calendar-range-press 1s both; }
.la-calendar-range:hover .la-calendar-range__wk1, .la-calendar-range.la-on .la-calendar-range__wk1 { animation: la-calendar-range-wk1 1s both; }
.la-calendar-range:hover .la-calendar-range__wk2, .la-calendar-range.la-on .la-calendar-range__wk2 { animation: la-calendar-range-wk2 1s both; }
@keyframes la-calendar-range-press {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-calendar-range-wk1 {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  16%, 28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.4, 0, .8, .9); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-range-wk2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  10%, 51% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .3, .3, 1); }
  78%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-range .la-calendar-range__cal, .la-calendar-range .la-calendar-range__wk1, .la-calendar-range .la-calendar-range__wk2 { animation: none !important; } }
`

export function CalendarRangeIcon({ size = 24, animate, className, ...props }: CalendarRangeIconProps) {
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
      className={`la-calendar-range${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-range__cal">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M16 2v3" />
        <path d="M3 9h18" />
        <path d="M8 2v3" />
        {/* both bars run right to left, so they are drawn from their end (left) for a left-to-right drag */}
        <path className="la-calendar-range__wk1" pathLength={1} d="M17 13h-6" />
        <path className="la-calendar-range__wk2" pathLength={1} d="M13 17H7" />
        <path d="M7 13h.01" />
        <path d="M17 17h.01" />
      </g>
    </svg>
  )
}

export default CalendarRangeIcon
