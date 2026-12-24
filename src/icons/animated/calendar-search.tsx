import { type SVGProps } from 'react'

export interface CalendarSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Finding a date: the glass lifts out of its corner and goes over the days on the page, first one, then the next,
// which is the one: it grows into a big solid square and stays marked as the glass goes back.
const css = `
.la-calendar-search .la-calendar-search__fx-heal, .la-calendar-search .la-calendar-search__fx-day, .la-calendar-search .la-calendar-search__fx-found { opacity: 0; }
.la-calendar-search .la-calendar-search__lens { transform-box: view-box; transform-origin: 18px 17px; }
.la-calendar-search .la-calendar-search__fx-day, .la-calendar-search .la-calendar-search__fx-found { transform-box: fill-box; transform-origin: center; }
.la-calendar-search:hover .la-calendar-search__lens, .la-calendar-search.la-on .la-calendar-search__lens { animation: la-calendar-search-lens 1.05s both; }
.la-calendar-search:hover .la-calendar-search__fx-heal, .la-calendar-search.la-on .la-calendar-search__fx-heal { animation: la-calendar-search-heal 1.05s both; }
.la-calendar-search:hover .la-calendar-search__fx-day, .la-calendar-search.la-on .la-calendar-search__fx-day { animation: la-calendar-search-day 1.05s both; }
.la-calendar-search:hover .la-calendar-search__fx-found, .la-calendar-search.la-on .la-calendar-search__fx-found { animation: la-calendar-search-found 1.05s both; }
@keyframes la-calendar-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.9%, 29.52% { transform: translate(-4.4px, -2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 53.33% { transform: translate(-9.8px, -2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.1%, 100% { transform: none; }
}
@keyframes la-calendar-search-heal {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; }
}
@keyframes la-calendar-search-day {
  0% { opacity: 0; transform: scale(.42); animation-timing-function: steps(1, end); }
  10.48% { opacity: 1; transform: scale(.42); animation-timing-function: steps(1, end); }
  60.95% { opacity: 0; transform: scale(.42); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.42); }
}
@keyframes la-calendar-search-found {
  0% { opacity: 0; transform: scale(.42); animation-timing-function: steps(1, end); }
  14.29% { opacity: 1; transform: scale(.42); animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: scale(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: scale(.42); animation-timing-function: steps(1, end); }
  95.71% { opacity: 0; transform: scale(.42); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.42); }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-search .la-calendar-search__lens, .la-calendar-search .la-calendar-search__fx-heal, .la-calendar-search .la-calendar-search__fx-day, .la-calendar-search .la-calendar-search__fx-found { animation: none !important; } }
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
      <path className="la-calendar-search__fx-heal" pathLength={1} d="M12.25 21H19a2 2 0 0 0 2-2v-8.31" />
      <rect className="la-calendar-search__fx-day" x="11.3" y="12.5" width="4.6" height="4.6" rx="1.3" fill="currentColor" stroke="none" />
      <rect className="la-calendar-search__fx-found" x="5.9" y="12.5" width="4.6" height="4.6" rx="1.3" fill="currentColor" stroke="none" />
      <g className="la-calendar-search__lens">
        <path d="m22 21-1.875-1.875" />
        <circle cx="18" cy="17" r="3" />
      </g>
    </svg>
  )
}

export default CalendarSearchIcon
