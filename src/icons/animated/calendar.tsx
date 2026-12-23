import type { SVGProps } from 'react'

export interface CalendarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The months fly by: a corner of the page is picked up and the leaf swings up over the rings, then the
// next one after it; each new page's header shows where the last leaf went, and the calendar is tugged up.
const css = `
.la-calendar__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar:hover .la-calendar__page, .la-calendar.la-on .la-calendar__page { animation: la-calendar-jolt 1s both; }
.la-calendar:hover .la-calendar__head, .la-calendar.la-on .la-calendar__head { animation: la-calendar-head 1s both; }
.la-calendar:hover .la-calendar__fx-leaf, .la-calendar.la-on .la-calendar__fx-leaf { animation: la-calendar-leaf 1s both; }
@keyframes la-calendar-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  14.28% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  34% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  35% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  49.28% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  69% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  14.28% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  29.24% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  29.64% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  49.28% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  64.24% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  64.64% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-jolt {
  0%, 34% { transform: none; animation-timing-function: ease-out; }
  38.5% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  49% { transform: none; }
  69% { transform: none; animation-timing-function: ease-out; }
  73.5% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar .la-calendar__page, .la-calendar .la-calendar__head, .la-calendar .la-calendar__fx-leaf { animation: none !important; } }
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
      <g className="la-calendar__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path className="la-calendar__head" d="M3 9h18" />
        <path className="la-calendar__fx-leaf" d="M3.5 21h17" />
      </g>
    </svg>
  )
}

export default CalendarIcon
