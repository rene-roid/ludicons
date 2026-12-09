import type { SVGProps } from 'react'

export interface CalendarCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ticked off: the day's tick is rubbed back to the start of its short leg and the day sits clean a beat;
// then the pen ticks it again, pressing down the short leg slowly and flicking the long stroke out so
// fast that the flick carries the whole tick up about its corner before it settles.
const css = `
.la-calendar-check__flick { transform-box: view-box; transform-origin: 11px 17px; }
.la-calendar-check:hover .la-calendar-check__tick, .la-calendar-check.la-on .la-calendar-check__tick { animation: la-calendar-check-tick 1s both; }
.la-calendar-check:hover .la-calendar-check__flick, .la-calendar-check.la-on .la-calendar-check__flick { animation: la-calendar-check-flick 1s both; }
@keyframes la-calendar-check-tick {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  22%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.75, 0, .95, .45); }
  58%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-check-flick {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .9, .6); }
  60% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check .la-calendar-check__tick, .la-calendar-check .la-calendar-check__flick { animation: none !important; } }
`

export function CalendarCheckIcon({ size = 24, animate, className, ...props }: CalendarCheckIconProps) {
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
      className={`la-calendar-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <g className="la-calendar-check__flick">
        <path className="la-calendar-check__tick" pathLength={1} d="m9 15 2 2 4-4" />
      </g>
    </svg>
  )
}

export default CalendarCheckIcon
