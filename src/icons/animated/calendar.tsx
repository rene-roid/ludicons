import { type SVGProps } from 'react'

export interface CalendarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On to the next page: a corner is picked up, the leaf is turned up over the rings, giving the calendar a small tug,
// and a fresh page lies there.
const css = `
.la-calendar .la-calendar__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar .la-calendar__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar:hover .la-calendar__page, .la-calendar.la-on .la-calendar__page { animation: la-calendar-page 0.85s both; }
.la-calendar:hover .la-calendar__head, .la-calendar.la-on .la-calendar__head { animation: la-calendar-head 0.85s both; }
.la-calendar:hover .la-calendar__fx-leaf, .la-calendar.la-on .la-calendar__fx-leaf { animation: la-calendar-fx-leaf 0.85s both; }
@keyframes la-calendar-page {
  0%, 61.18% { transform: none; animation-timing-function: ease-out; }
  67.06% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  88.24%, 100% { transform: none; }
}
@keyframes la-calendar-head {
  0% { transform: none; animation-timing-function: ease-out; }
  22.02% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  61.18% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  61.29%, 100% { transform: none; }
}
@keyframes la-calendar-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.35% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  22.02% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  61.18% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  62.35%, 100% { opacity: 0; transform: translateY(-12px); }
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
