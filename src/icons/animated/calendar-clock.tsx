import type { SVGProps } from 'react'

export interface CalendarClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the clock's hands race round, and every time the long one comes full circle another day is
// over and its page is turned up over the rings, tugging the calendar up.
const css = `
.la-calendar-clock__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-clock__fx-short, .la-calendar-clock__fx-full { opacity: 0; }
.la-calendar-clock:hover .la-calendar-clock__page, .la-calendar-clock.la-on .la-calendar-clock__page { animation: la-calendar-clock-jolt 1.1s both; }
.la-calendar-clock:hover .la-calendar-clock__head, .la-calendar-clock.la-on .la-calendar-clock__head { animation: la-calendar-clock-head 1.1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-leaf, .la-calendar-clock.la-on .la-calendar-clock__fx-leaf { animation: la-calendar-clock-leaf 1.1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-short, .la-calendar-clock.la-on .la-calendar-clock__fx-short { animation: la-calendar-clock-short 1.1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-full, .la-calendar-clock.la-on .la-calendar-clock__fx-full { animation: la-calendar-clock-full 1.1s both; }
.la-calendar-clock__fx-long, .la-calendar-clock__fx-short-hand { opacity: 0; transform-box: view-box; transform-origin: 17px 17.2px; }
.la-calendar-clock:hover .la-calendar-clock__hands, .la-calendar-clock.la-on .la-calendar-clock__hands { animation: la-calendar-clock-hands 1.1s steps(1, end) both; }
.la-calendar-clock:hover .la-calendar-clock__fx-long, .la-calendar-clock.la-on .la-calendar-clock__fx-long { animation: la-calendar-clock-long 1.1s both; }
.la-calendar-clock:hover .la-calendar-clock__fx-short-hand, .la-calendar-clock.la-on .la-calendar-clock__fx-short-hand { animation: la-calendar-clock-short-hand 1.1s both; }
@keyframes la-calendar-clock-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; transform: translateY(-5.6px) skewY(-9deg); animation-timing-function: linear; }
  9.93% { opacity: 1; transform: translateY(-7.6px) skewY(-13deg); animation-timing-function: ease-out; }
  15.33% { opacity: 1; transform: translateY(-8.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  32.73% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  33.64% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  39.09% { opacity: 1; transform: translateY(-5.6px) skewY(-9deg); animation-timing-function: linear; }
  43.56% { opacity: 1; transform: translateY(-7.6px) skewY(-13deg); animation-timing-function: ease-out; }
  48.96% { opacity: 1; transform: translateY(-8.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  66.36% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  67.27%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-clock-head {
  0% { opacity: 1; transform: none; }
  2.73% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  15.33% { opacity: 1; transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  28.53% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  28.89% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32.73% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  36.36% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  48.96% { opacity: 1; transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  62.16% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  62.53% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  66.36%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-clock-jolt {
  0%, 32.73% { transform: none; animation-timing-function: ease-out; }
  36.82% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  46.36% { transform: none; }
  66.36% { transform: none; animation-timing-function: ease-out; }
  70.45% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  87.27%, 100% { transform: none; }
}
@keyframes la-calendar-clock-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; animation-timing-function: steps(1, end); }
  26.73% { opacity: 0; animation-timing-function: steps(1, end); }
  39.09% { opacity: 1; animation-timing-function: steps(1, end); }
  60.36%, 100% { opacity: 0; }
}
@keyframes la-calendar-clock-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26.73% { opacity: 1; animation-timing-function: steps(1, end); }
  33.64% { opacity: 0; animation-timing-function: steps(1, end); }
  60.36% { opacity: 1; animation-timing-function: steps(1, end); }
  67.27%, 100% { opacity: 0; }
}
@keyframes la-calendar-clock-hands {
  0% { opacity: 1; }
  1% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-calendar-clock-long {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-calendar-clock-short-hand {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: rotate(360deg); }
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
