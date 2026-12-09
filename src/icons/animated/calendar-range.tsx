import type { SVGProps } from 'react'

export interface CalendarRangeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking a date range: the selection snaps back to its first day, the next week's part first, then it
// is dragged out again: across to the end of the first week, wrapping into the next and on to its last day.
const css = `
.la-calendar-range:hover .la-calendar-range__wk1, .la-calendar-range.la-on .la-calendar-range__wk1 { animation: la-calendar-range-wk1 1.1s both; }
.la-calendar-range:hover .la-calendar-range__wk2, .la-calendar-range.la-on .la-calendar-range__wk2 { animation: la-calendar-range-wk2 1.1s both; }
@keyframes la-calendar-range-wk1 {
  0%, 9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  21%, 36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  56%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-range-wk2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  12%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-range .la-calendar-range__wk1, .la-calendar-range .la-calendar-range__wk2 { animation: none !important; } }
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
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M16 2v3" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
      {/* both bars run right to left, so they are drawn from their end (left) for a left-to-right drag */}
      <path className="la-calendar-range__wk1" pathLength={1} d="M17 13h-6" />
      <path className="la-calendar-range__wk2" pathLength={1} d="M13 17H7" />
      <path d="M7 13h.01" />
      <path d="M17 17h.01" />
    </svg>
  )
}

export default CalendarRangeIcon
