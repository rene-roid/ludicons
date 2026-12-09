import type { SVGProps } from 'react'

export interface CalendarCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick is peeled off the day, lifting toward you as it goes, and is stamped straight back
// on like a rubber date stamp: it comes down big and tilted and slams onto the page, which recoils
// under the blow.
const css = `
.la-calendar-check__page { transform-box: view-box; transform-origin: 12px 22px; }
.la-calendar-check__mark { transform-box: fill-box; transform-origin: center; }
.la-calendar-check:hover .la-calendar-check__page, .la-calendar-check.la-on .la-calendar-check__page { animation: la-calendar-check-recoil .9s both; }
.la-calendar-check:hover .la-calendar-check__mark, .la-calendar-check.la-on .la-calendar-check__mark { animation: la-calendar-check-stamp .9s both; }
@keyframes la-calendar-check-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  11% { transform: scale(1.5) rotate(-12deg); opacity: 0; animation-timing-function: steps(1, end); }
  12%, 17% { transform: scale(2.2) rotate(-20deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  22% { opacity: 1; }
  30% { transform: scale(.85); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; opacity: 1; }
}
@keyframes la-calendar-check-recoil {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  33% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check .la-calendar-check__page, .la-calendar-check .la-calendar-check__mark { animation: none !important; } }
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
      <g className="la-calendar-check__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path className="la-calendar-check__mark" d="m9 15 2 2 4-4" />
      </g>
    </svg>
  )
}

export default CalendarCheckIcon
