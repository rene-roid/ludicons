import type { SVGProps } from 'react'

export interface CalendarCheck2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Confirmed: the corner tick is peeled off, lifting toward you, and is stamped straight back on like a
// rubber date stamp: it comes down a size bigger over the page's corner and slams into place,
// and the calendar is jolted down under the blow.
const css = `
.la-calendar-check-2__page { transform-box: view-box; transform-origin: 12px 22px; }
.la-calendar-check-2__mark { transform-box: view-box; transform-origin: 21px 20.5px; }
.la-calendar-check-2:hover .la-calendar-check-2__page, .la-calendar-check-2.la-on .la-calendar-check-2__page { animation: la-calendar-check-2-recoil .8s both; }
.la-calendar-check-2:hover .la-calendar-check-2__mark, .la-calendar-check-2.la-on .la-calendar-check-2__mark { animation: la-calendar-check-2-stamp .8s both; }
@keyframes la-calendar-check-2-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  8% { transform: scale(1.15); opacity: 0; animation-timing-function: steps(1, end); }
  14% { transform: scale(1.25); opacity: 1; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  24% { transform: scale(.85); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; opacity: 1; }
}
@keyframes la-calendar-check-2-recoil {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  26% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check-2 .la-calendar-check-2__page, .la-calendar-check-2 .la-calendar-check-2__mark { transform-box: view-box; transform-origin: 21px 20.5px; } }
`

export function CalendarCheck2Icon({ size = 24, animate, className, ...props }: CalendarCheck2IconProps) {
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
      className={`la-calendar-check-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-check-2__page">
        <path d="M19 3H5" />
        <path d="M21 13V5" />
        <path d="M21 5a2 2 0 0 0-2-2" />
        <path d="M3 19a2 2 0 0 0 2 2" />
        <path d="M3 5v14" />
        <path d="M5 3a2 2 0 0 0-2 2" />
        <path d="M16 2v3" />
        <path d="M3 9h18" />
        <path d="M5 21h7.5" />
        <path d="M8 2v3" />
        <path className="la-calendar-check-2__mark" d="m16 19 2 2 4-4" />
      </g>
    </svg>
  )
}

export default CalendarCheck2Icon
