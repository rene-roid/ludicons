import type { SVGProps } from 'react'

export interface CalendarSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking for a date: the magnifying glass lifts out of its corner and glides onto the page, scans the
// days from side to side, tilting, and slides back home; while it is away the page's corner closes up.
const css = `
.la-calendar-search__lens { transform-box: view-box; transform-origin: 18px 17px; }
.la-calendar-search__fx-heal { opacity: 0; }
.la-calendar-search:hover .la-calendar-search__lens, .la-calendar-search.la-on .la-calendar-search__lens { animation: la-calendar-search-scan 1.2s both; }
.la-calendar-search:hover .la-calendar-search__fx-heal, .la-calendar-search.la-on .la-calendar-search__fx-heal { animation: la-calendar-search-heal 1.2s steps(1, end) both; }
@keyframes la-calendar-search-scan {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  18% { transform: translate(-4px, -2.5px) rotate(-6deg); animation-timing-function: ease-in-out; }
  38% { transform: translate(-9px, -2.5px) rotate(8deg); animation-timing-function: ease-in-out; }
  56% { transform: translate(-5px, -2.5px) rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-calendar-search-heal {
  0% { opacity: 0; }
  17% { opacity: 1; }
  58%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-search .la-calendar-search__lens, .la-calendar-search .la-calendar-search__fx-heal { animation: none !important; } }
`

export function CalendarSearchIcon({ size = 24, animate, className, ...props }: CalendarSearchIconProps) {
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
      className={`la-calendar-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 2v3" />
      <path d="M21 10.69V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
      {/* the page's corner, shown only while the glass is away from it */}
      <path className="la-calendar-search__fx-heal" d="M12.25 21H19a2 2 0 0 0 2-2v-8.31" />
      <g className="la-calendar-search__lens">
        <path d="m22 21-1.875-1.875" />
        <circle cx="18" cy="17" r="3" />
      </g>
    </svg>
  )
}

export default CalendarSearchIcon
