import { useId, type SVGProps } from 'react'

export interface CalendarDaysIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicking through the weeks: the rows of days are pulled down a touch, then flung up; two weeks scroll
// away under the header while new weeks roll in from the bottom edge, slowing to a stop on the grid.
const css = `
.la-calendar-days__fx-row { opacity: 0; }
.la-calendar-days:hover .la-calendar-days__weeks, .la-calendar-days.la-on .la-calendar-days__weeks { animation: la-calendar-days-scroll 1.1s both; }
.la-calendar-days:hover .la-calendar-days__fx-row, .la-calendar-days.la-on .la-calendar-days__fx-row { animation: la-calendar-days-show 1.1s steps(1, end) both; }
@keyframes la-calendar-days-scroll {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76% { transform: translateY(-8px); animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-calendar-days-show {
  0% { opacity: 1; }
  77%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-days .la-calendar-days__weeks, .la-calendar-days .la-calendar-days__fx-row { animation: none !important; } }
`

export function CalendarDaysIcon({ size = 24, animate, className, ...props }: CalendarDaysIconProps) {
  const maskId = `la-calendar-days-page-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        {/* the page between the header line and the bottom edge: weeks scroll out of sight at those lines */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="10" width="24" height="10" fill="#fff" />
        </mask>
      </defs>
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <g mask={`url(#${maskId})`}>
        <g className="la-calendar-days__weeks">
          <path d="M8 13h.01" />
          <path d="M12 13h.01" />
          <path d="M16 13h.01" />
          <path d="M8 17h.01" />
          <path d="M12 17h.01" />
          <path d="M16 17h.01" />
          {/* the next two weeks, waiting below the bottom edge */}
          <path className="la-calendar-days__fx-row" d="M8 21h.01M12 21h.01M16 21h.01" />
          <path className="la-calendar-days__fx-row" d="M8 25h.01M12 25h.01M16 25h.01" />
        </g>
      </g>
    </svg>
  )
}

export default CalendarDaysIcon
