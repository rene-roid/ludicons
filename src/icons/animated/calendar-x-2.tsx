import type { SVGProps } from 'react'

export interface CalendarX2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cancelled: the corner X is peeled off, lifting toward you, and is stamped straight back on like a
// rubber date stamp: it comes down big over the page's corner and slams into place, and the calendar
// recoils under the blow.
const css = `
.la-calendar-x-2__page { transform-box: view-box; transform-origin: 12px 22px; }
.la-calendar-x-2__mark { transform-box: view-box; transform-origin: 22px 21px; }
.la-calendar-x-2:hover .la-calendar-x-2__page, .la-calendar-x-2.la-on .la-calendar-x-2__page { animation: la-calendar-x-2-recoil .9s both; }
.la-calendar-x-2:hover .la-calendar-x-2__mark, .la-calendar-x-2.la-on .la-calendar-x-2__mark { animation: la-calendar-x-2-stamp .9s both; }
@keyframes la-calendar-x-2-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  11% { transform: scale(1.4); opacity: 0; animation-timing-function: steps(1, end); }
  12%, 17% { transform: scale(1.8); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  22% { opacity: 1; }
  30% { transform: scale(.85); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; opacity: 1; }
}
@keyframes la-calendar-x-2-recoil {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  33% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x-2 .la-calendar-x-2__page, .la-calendar-x-2 .la-calendar-x-2__mark { animation: none !important; } }
`

export function CalendarX2Icon({ size = 24, animate, className, ...props }: CalendarX2IconProps) {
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
      className={`la-calendar-x-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-x-2__page">
        <path d="M16 2v3" />
        <path d="M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
        <path d="M3 9h18" />
        <path d="M8 2v3" />
        <g className="la-calendar-x-2__mark">
          <path d="m17 16 5 5" />
          <path d="m17 21 5-5" />
        </g>
      </g>
    </svg>
  )
}

export default CalendarX2Icon
