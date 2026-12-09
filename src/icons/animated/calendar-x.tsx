import type { SVGProps } from 'react'

export interface CalendarXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cancelled, stamped: the X is lifted off the day like a rubber date stamp, tilting as it comes up
// toward you, held a beat, then slammed straight back down into place; the calendar is jolted down
// under the blow and eases back.
const css = `
.la-calendar-x__page { transform-box: view-box; transform-origin: 12px 22px; }
.la-calendar-x__mark { transform-box: fill-box; transform-origin: center; }
.la-calendar-x:hover .la-calendar-x__page, .la-calendar-x.la-on .la-calendar-x__page { animation: la-calendar-x-recoil .85s both; }
.la-calendar-x:hover .la-calendar-x__mark, .la-calendar-x.la-on .la-calendar-x__mark { animation: la-calendar-x-stamp .85s both; }
@keyframes la-calendar-x-stamp {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  22% { transform: translateY(-1.3px) scale(1.18) rotate(-10deg); stroke-width: 1.7px; animation-timing-function: ease-in-out; }
  31% { transform: translateY(-1.7px) scale(1.22) rotate(-10deg); stroke-width: 1.64px; animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  39%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-calendar-x-recoil {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  42% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x .la-calendar-x__page, .la-calendar-x .la-calendar-x__mark { transform-box: fill-box; transform-origin: center; } }
`

export function CalendarXIcon({ size = 24, animate, className, ...props }: CalendarXIconProps) {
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
      className={`la-calendar-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-x__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <g className="la-calendar-x__mark">
          <path d="m14 13-4 4" />
          <path d="m10 13 4 4" />
        </g>
      </g>
    </svg>
  )
}

export default CalendarXIcon
