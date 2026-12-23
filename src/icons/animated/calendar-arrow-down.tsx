import type { SVGProps } from 'react'

export interface CalendarArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned back: the arrow lifts, then plunges and brings the last page down with it; the leaf swings
// down from the rings and slaps flat, jolting the calendar.
const css = `
.la-calendar-arrow-down__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-arrow-down__fx-short, .la-calendar-arrow-down__fx-full { opacity: 0; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__page, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__page { animation: la-calendar-arrow-down-jolt 0.9s both; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__head, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__head { animation: la-calendar-arrow-down-head 0.9s both; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__fx-leaf, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__fx-leaf { animation: la-calendar-arrow-down-leaf 0.9s both; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__fx-short, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__fx-short { animation: la-calendar-arrow-down-short 0.9s both; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__fx-full, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__fx-full { animation: la-calendar-arrow-down-full 0.9s both; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__arrow, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__arrow { animation: la-calendar-arrow-down-arrow 0.9s both; }
@keyframes la-calendar-arrow-down-leaf {
  0% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(-12px); animation-timing-function: ease-out; }
  16.8% { opacity: 1; transform: translateY(-10.9px) skewY(9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  40% { opacity: 1; transform: translateY(-4px) skewY(7deg); animation-timing-function: steps(1, end); }
  40.44%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-arrow-down-head {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1.67% { opacity: 0; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-arrow-down-jolt {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  45% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  65.56%, 100% { transform: none; }
}
@keyframes la-calendar-arrow-down-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.62% { opacity: 1; animation-timing-function: steps(1, end); }
  40%, 100% { opacity: 0; }
}
@keyframes la-calendar-arrow-down-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  25.62%, 100% { opacity: 0; }
}
@keyframes la-calendar-arrow-down-arrow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16.67% { transform: translateY(-1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  38.33% { transform: translateY(1.5px); animation-timing-function: ease-out; }
  50% { transform: translateY(1.5px); animation-timing-function: ease-in-out; }
  84.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-arrow-down .la-calendar-arrow-down__page, .la-calendar-arrow-down .la-calendar-arrow-down__head, .la-calendar-arrow-down .la-calendar-arrow-down__fx-leaf, .la-calendar-arrow-down .la-calendar-arrow-down__fx-short, .la-calendar-arrow-down .la-calendar-arrow-down__fx-full, .la-calendar-arrow-down .la-calendar-arrow-down__arrow { animation: none !important; } }
`

export function CalendarArrowDownIcon({ size = 24, animate, className, ...props }: CalendarArrowDownIconProps) {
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
      className={`la-calendar-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-arrow-down__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.37" />
        <path className="la-calendar-arrow-down__head" d="M3 9h18" />
        {/* the turning leaf's bottom edge: short while it is beside the symbol, full width above it */}
        <g className="la-calendar-arrow-down__fx-leaf">
          <path className="la-calendar-arrow-down__fx-short" d="M3 21h9.37" />
          <path className="la-calendar-arrow-down__fx-full" d="M3.5 21h17" />
        </g>
      </g>
      <g className="la-calendar-arrow-down__arrow">
        <path d="m15 18 3 3v-6" />
        <path d="m18 21 3-3" />
      </g>
    </svg>
  )
}

export default CalendarArrowDownIcon
