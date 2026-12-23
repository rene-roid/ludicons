import type { SVGProps } from 'react'

export interface CalendarClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the clock's hands race round, the long one twice for the short one's once, and as they
// whirl the day is over and its page is turned up over the rings.
const css = `
.la-calendar-clock__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-clock__fx-short, .la-calendar-clock__fx-full { opacity: 0; }
.la-calendar-clock:hover .la-calendar-clock__page, .la-calendar-clock.la-on .la-calendar-clock__page { animation: la-calendar-clock-jolt 1s both; }
.la-calendar-clock:hover .la-calendar-clock__head, .la-calendar-clock.la-on .la-calendar-clock__head { animation: la-calendar-clock-head 1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-leaf, .la-calendar-clock.la-on .la-calendar-clock__fx-leaf { animation: la-calendar-clock-leaf 1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-short, .la-calendar-clock.la-on .la-calendar-clock__fx-short { animation: la-calendar-clock-short 1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-full, .la-calendar-clock.la-on .la-calendar-clock__fx-full { animation: la-calendar-clock-full 1s both; }
.la-calendar-clock__fx-long, .la-calendar-clock__fx-short-hand { opacity: 0; transform-box: view-box; transform-origin: 17px 17.2px; }
.la-calendar-clock:hover .la-calendar-clock__hands, .la-calendar-clock.la-on .la-calendar-clock__hands { animation: la-calendar-clock-hands 1s steps(1, end) both; }
.la-calendar-clock:hover .la-calendar-clock__fx-long, .la-calendar-clock.la-on .la-calendar-clock__fx-long { animation: la-calendar-clock-long 1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-short-hand, .la-calendar-clock.la-on .la-calendar-clock__fx-short-hand { animation: la-calendar-clock-short-hand 1s both; }
@keyframes la-calendar-clock-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: translateY(-6.5px) skewY(-9deg); animation-timing-function: linear; }
  30.64% { opacity: 1; transform: translateY(-8.5px) skewY(-13deg); animation-timing-function: ease-out; }
  37.12% { opacity: 1; transform: translateY(-9.1px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  58% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  59%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-clock-head {
  0% { opacity: 1; transform: none; }
  22% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  37.12% { opacity: 1; transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  52.96% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  53.36% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-clock-jolt {
  0%, 58% { transform: none; animation-timing-function: ease-out; }
  62.5% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  81%, 100% { transform: none; }
}
@keyframes la-calendar-clock-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  50.8%, 100% { opacity: 0; }
}
@keyframes la-calendar-clock-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.8% { opacity: 1; animation-timing-function: steps(1, end); }
  59%, 100% { opacity: 0; }
}
@keyframes la-calendar-clock-hands {
  0% { opacity: 1; }
  1% { opacity: 0; }
  90%, 100% { opacity: 1; }
}
@keyframes la-calendar-clock-long {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-calendar-clock-short-hand {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-clock .la-calendar-clock__page, .la-calendar-clock .la-calendar-clock__head, .la-calendar-clock .la-calendar-clock__fx-leaf, .la-calendar-clock .la-calendar-clock__fx-short, .la-calendar-clock .la-calendar-clock__fx-full, .la-calendar-clock .la-calendar-clock__hands, .la-calendar-clock .la-calendar-clock__fx-long, .la-calendar-clock .la-calendar-clock__fx-short-hand { animation: none !important; } }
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
      <g className="la-calendar-clock__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935" />
        <path className="la-calendar-clock__head" d="M3 9h9.873" />
        {/* the turning leaf's bottom edge: short while it is beside the symbol, full width above it */}
        <g className="la-calendar-clock__fx-leaf">
          <path className="la-calendar-clock__fx-short" d="M3 21h7" />
          <path className="la-calendar-clock__fx-full" d="M3 21h9.873" />
        </g>
      </g>
      <circle cx="17" cy="17" r="5" />
      <path className="la-calendar-clock__hands" d="M17 15.5v1.7l1 .625" />
      <path className="la-calendar-clock__fx-long" d="M17 15v2.2" />
      <path className="la-calendar-clock__fx-short-hand" d="M17 17.2l1 .625" />
    </svg>
  )
}

export default CalendarClockIcon
