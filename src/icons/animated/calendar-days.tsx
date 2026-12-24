import type { SVGProps } from 'react'

export interface CalendarDaysIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A month goes by: day after day is marked off, each dot popping up into a fat one, until the month is full; then
// the page is turned up over the rings with all of them on it, and a new month lies there with its days still to
// come.
const css = `
.la-calendar-days .la-calendar-days__fx-leaf { opacity: 0; }
.la-calendar-days .la-calendar-days__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-days .la-calendar-days__days { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-days:hover .la-calendar-days__page, .la-calendar-days.la-on .la-calendar-days__page { animation: la-calendar-days-page 1.08s both; }
.la-calendar-days:hover .la-calendar-days__head, .la-calendar-days.la-on .la-calendar-days__head { animation: la-calendar-days-head 1.08s both; }
.la-calendar-days:hover .la-calendar-days__fx-leaf, .la-calendar-days.la-on .la-calendar-days__fx-leaf { animation: la-calendar-days-leaf 1.08s both; }
.la-calendar-days:hover .la-calendar-days__days, .la-calendar-days.la-on .la-calendar-days__days { animation: la-calendar-days-days 1.08s both; }
.la-calendar-days:hover .la-calendar-days__day-1, .la-calendar-days.la-on .la-calendar-days__day-1 { animation: la-calendar-days-day-1 1.08s both; }
.la-calendar-days:hover .la-calendar-days__day-2, .la-calendar-days.la-on .la-calendar-days__day-2 { animation: la-calendar-days-day-2 1.08s both; }
.la-calendar-days:hover .la-calendar-days__day-3, .la-calendar-days.la-on .la-calendar-days__day-3 { animation: la-calendar-days-day-3 1.08s both; }
.la-calendar-days:hover .la-calendar-days__day-4, .la-calendar-days.la-on .la-calendar-days__day-4 { animation: la-calendar-days-day-4 1.08s both; }
.la-calendar-days:hover .la-calendar-days__day-5, .la-calendar-days.la-on .la-calendar-days__day-5 { animation: la-calendar-days-day-5 1.08s both; }
.la-calendar-days:hover .la-calendar-days__day-6, .la-calendar-days.la-on .la-calendar-days__day-6 { animation: la-calendar-days-day-6 1.08s both; }
@keyframes la-calendar-days-page {
  0%, 85.19% { transform: none; animation-timing-function: ease-out; }
  89.35% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  103.7% { transform: none; }
}
@keyframes la-calendar-days-head {
  0%, 51.85% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  65.83% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  80.56% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  80.93% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  85.19%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-days-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  54.54% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  65.83% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  85.19% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  86.11% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-days-days {
  0%, 51.85% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  65% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  71.76% { opacity: 1; transform: translateY(-1.9px) skewY(-9deg); animation-timing-function: steps(1, end); }
  72.13% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  79.63%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-days-day-1 {
  0%, 2.78% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.26% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  74.07%, 100% { stroke-width: 2px; }
}
@keyframes la-calendar-days-day-2 {
  0%, 9.26% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.74% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.15% { stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  74.07%, 100% { stroke-width: 2px; }
}
@keyframes la-calendar-days-day-3 {
  0%, 15.74% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.22% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.63% { stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  74.07%, 100% { stroke-width: 2px; }
}
@keyframes la-calendar-days-day-4 {
  0%, 22.22% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.7% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.11% { stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  74.07%, 100% { stroke-width: 2px; }
}
@keyframes la-calendar-days-day-5 {
  0%, 28.7% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.19% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.59% { stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  74.07%, 100% { stroke-width: 2px; }
}
@keyframes la-calendar-days-day-6 {
  0%, 35.19% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { stroke-width: 4.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.07% { stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  74.07%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-days .la-calendar-days__page, .la-calendar-days .la-calendar-days__head, .la-calendar-days .la-calendar-days__fx-leaf, .la-calendar-days .la-calendar-days__days, .la-calendar-days .la-calendar-days__day-1, .la-calendar-days .la-calendar-days__day-2, .la-calendar-days .la-calendar-days__day-3, .la-calendar-days .la-calendar-days__day-4, .la-calendar-days .la-calendar-days__day-5, .la-calendar-days .la-calendar-days__day-6 { animation: none !important; } }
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
      <g className="la-calendar-days__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path className="la-calendar-days__head" d="M3 9h18" />
        <path className="la-calendar-days__fx-leaf" d="M3.5 21h17" />
        <g className="la-calendar-days__days">
          <path className="la-calendar-days__day-1" d="M8 13h.01" />
          <path className="la-calendar-days__day-2" d="M12 13h.01" />
          <path className="la-calendar-days__day-3" d="M16 13h.01" />
          <path className="la-calendar-days__day-4" d="M8 17h.01" />
          <path className="la-calendar-days__day-5" d="M12 17h.01" />
          <path className="la-calendar-days__day-6" d="M16 17h.01" />
        </g>
      </g>
    </svg>
  )
}

export default CalendarDaysIcon
