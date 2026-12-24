import { useId, type SVGProps } from 'react'

export interface CalendarDayFirstIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new month starts: the page and its marked day are turned up over the rings, and on the fresh page a fat
// marker drops out from under the header straight onto the first day and lands with a thud, settling into its dot.
// Chrome draws Lucide's r .5 dot with a pinhole, so a thicker stroke would make it a ring: the falling marker is a
// solid stand-in that hands back to the dot once it has settled.
const css = `
.la-calendar-day-first__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-day-first__dot, .la-calendar-day-first__fx-dot { transform-box: fill-box; transform-origin: center; }
.la-calendar-day-first__fx-dot { opacity: 0; }
.la-calendar-day-first:hover .la-calendar-day-first__page, .la-calendar-day-first.la-on .la-calendar-day-first__page { animation: la-calendar-day-first-jolt .95s both; }
.la-calendar-day-first:hover .la-calendar-day-first__head, .la-calendar-day-first.la-on .la-calendar-day-first__head { animation: la-calendar-day-first-head .95s both; }
.la-calendar-day-first:hover .la-calendar-day-first__fx-leaf, .la-calendar-day-first.la-on .la-calendar-day-first__fx-leaf { animation: la-calendar-day-first-leaf .95s both; }
.la-calendar-day-first:hover .la-calendar-day-first__thud, .la-calendar-day-first.la-on .la-calendar-day-first__thud { animation: la-calendar-day-first-thud .95s both; }
.la-calendar-day-first:hover .la-calendar-day-first__dot, .la-calendar-day-first.la-on .la-calendar-day-first__dot { animation: la-calendar-day-first-dot .95s both; }
.la-calendar-day-first:hover .la-calendar-day-first__fx-dot, .la-calendar-day-first.la-on .la-calendar-day-first__fx-dot { animation: la-calendar-day-first-fall .95s both; }
@keyframes la-calendar-day-first-dot {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  15% { opacity: 1; transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22% { opacity: 1; transform: translateY(-1.8px); animation-timing-function: steps(1, end); }
  22.5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-day-first-fall {
  0% { opacity: 0; transform: translateY(-6.5px) scale(1.4); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translateY(-6.5px) scale(1.4); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  57% { opacity: 1; transform: scale(1.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-day-first-thud {
  0%, 57% { transform: none; animation-timing-function: ease-out; }
  62% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-calendar-day-first-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  15.92% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  37.89% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  38.95%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-day-first-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  15.92% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  32.59% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  33.01% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.89%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-day-first-jolt {
  0%, 37.89% { transform: none; animation-timing-function: ease-out; }
  42.63% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-day-first .la-calendar-day-first__page, .la-calendar-day-first .la-calendar-day-first__head, .la-calendar-day-first .la-calendar-day-first__fx-leaf, .la-calendar-day-first .la-calendar-day-first__thud, .la-calendar-day-first .la-calendar-day-first__dot, .la-calendar-day-first .la-calendar-day-first__fx-dot { animation: none !important; } }
`

export function CalendarDayFirstIcon({ size = 24, animate, className, ...props }: CalendarDayFirstIconProps) {
  const id = `la-calendar-day-first-${useId().replace(/[^\w-]/g, '')}`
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
      className={`la-calendar-day-first${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <rect x="4" y="10" width="16" height="10" />
        </clipPath>
      </defs>
      <g className="la-calendar-day-first__thud">
        <g className="la-calendar-day-first__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path className="la-calendar-day-first__head" d="M3 9h18" />
          <path className="la-calendar-day-first__fx-leaf" d="M3.5 21h17" />
          <g clipPath={`url(#${id})`}>
            <circle className="la-calendar-day-first__dot" cx="7.5" cy="13.5" r=".5" />
            <circle className="la-calendar-day-first__fx-dot" cx="7.5" cy="13.5" r="1.5" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CalendarDayFirstIcon
