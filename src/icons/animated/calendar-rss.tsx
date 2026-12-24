import { type SVGProps } from 'react'

export interface CalendarRssIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New dates in the feed: the waves are drawn into the dot, which swells, and then it sends them out
// across the calendar again, one after the other.
const css = `
.la-calendar-rss .la-calendar-rss__inner, .la-calendar-rss .la-calendar-rss__outer { transform-box: view-box; transform-origin: 13px 21px; }
.la-calendar-rss:hover .la-calendar-rss__outer, .la-calendar-rss.la-on .la-calendar-rss__outer { animation: la-calendar-rss-outer 0.86s both; }
.la-calendar-rss:hover .la-calendar-rss__inner, .la-calendar-rss.la-on .la-calendar-rss__inner { animation: la-calendar-rss-inner 0.86s both; }
.la-calendar-rss:hover .la-calendar-rss__dot, .la-calendar-rss.la-on .la-calendar-rss__dot { animation: la-calendar-rss-dot 0.86s both; }
@keyframes la-calendar-rss-outer {
  0% { opacity: 1; stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.09% { opacity: 1; stroke-width: 6.67px; transform: scale(0.3); animation-timing-function: steps(1, end); }
  22.67% { opacity: 0; stroke-width: 6.67px; transform: scale(0.3); animation-timing-function: steps(1, end); }
  31% { opacity: 1; stroke-width: 6.67px; transform: scale(0.3); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  72.09%, 100% { opacity: 1; stroke-width: 2px; transform: none; }
}
@keyframes la-calendar-rss-inner {
  0% { opacity: 1; stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.09% { opacity: 1; stroke-width: 3.64px; transform: scale(0.55); animation-timing-function: steps(1, end); }
  22.67% { opacity: 0; stroke-width: 3.64px; transform: scale(0.55); animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-width: 3.64px; transform: scale(0.55); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  88.37%, 100% { opacity: 1; stroke-width: 2px; transform: none; }
}
@keyframes la-calendar-rss-dot {
  0%, 8.14% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 30% { stroke-width: 3.8px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { stroke-width: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.37%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-rss .la-calendar-rss__outer, .la-calendar-rss .la-calendar-rss__inner, .la-calendar-rss .la-calendar-rss__dot { animation: none !important; } }
`

export function CalendarRssIcon({ size = 24, animate, className, ...props }: CalendarRssIconProps) {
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
      className={`la-calendar-rss${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-calendar-rss__outer" d="M13 13a8 8 0 0 1 8 8" />
      <path className="la-calendar-rss__inner" d="M13 17a4 4 0 0 1 4 4" />
      <path className="la-calendar-rss__dot" d="M13 21h.01" />
      <path d="M16 2v3" />
      <path d="M21 12.05V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
    </svg>
  )
}

export default CalendarRssIcon
