import { useId, type SVGProps } from 'react'

export interface CalendarDayLastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The month is over: the last day is pressed, its marker swelling fat as the calendar dips under the finger, and
// the press peels that corner up, turning the page over the rings; on the fresh page a new marker drops out from
// under the header all the way down onto the last day and lands with a thud, settling into its dot.
// Chrome draws Lucide's r .5 dot with a pinhole, so a thicker stroke would make it a ring: the fat marker is a solid
// stand-in that hands back to the dot once it has settled.
const css = `
.la-calendar-day-last__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-day-last__fx-dot { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-calendar-day-last:hover .la-calendar-day-last__page, .la-calendar-day-last.la-on .la-calendar-day-last__page { animation: la-calendar-day-last-jolt 1.15s both; }
.la-calendar-day-last:hover .la-calendar-day-last__head, .la-calendar-day-last.la-on .la-calendar-day-last__head { animation: la-calendar-day-last-head 1.15s both; }
.la-calendar-day-last:hover .la-calendar-day-last__fx-leaf, .la-calendar-day-last.la-on .la-calendar-day-last__fx-leaf { animation: la-calendar-day-last-leaf 1.15s both; }
.la-calendar-day-last:hover .la-calendar-day-last__thud, .la-calendar-day-last.la-on .la-calendar-day-last__thud { animation: la-calendar-day-last-thud 1.15s both; }
.la-calendar-day-last:hover .la-calendar-day-last__dot, .la-calendar-day-last.la-on .la-calendar-day-last__dot { animation: la-calendar-day-last-dot 1.15s both; }
.la-calendar-day-last:hover .la-calendar-day-last__fx-dot, .la-calendar-day-last.la-on .la-calendar-day-last__fx-dot { animation: la-calendar-day-last-marker 1.15s both; }
@keyframes la-calendar-day-last-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  69.6%, 100% { opacity: 1; }
}
@keyframes la-calendar-day-last-marker {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: scale(1.45); animation-timing-function: steps(1, end); }
  16% { opacity: 0; transform: translateY(-9px) scale(1.4); animation-timing-function: steps(1, end); }
  46.4% { opacity: 1; transform: translateY(-9px) scale(1.4); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  62.6% { opacity: 1; transform: scale(1.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  69.7%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-day-last-thud {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 13% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  22% { transform: none; }
  62% { transform: none; animation-timing-function: ease-out; }
  66.5% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  89%, 100% { transform: none; }
}
@keyframes la-calendar-day-last-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  26.5% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  44.7% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  45.6%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-day-last-head {
  0%, 13.4% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  26.5% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  40.35% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  40.66% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44.7%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-day-last-jolt {
  0%, 44.7% { transform: none; animation-timing-function: ease-out; }
  48.6% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  59.7%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-day-last .la-calendar-day-last__page, .la-calendar-day-last .la-calendar-day-last__head, .la-calendar-day-last .la-calendar-day-last__fx-leaf, .la-calendar-day-last .la-calendar-day-last__thud, .la-calendar-day-last .la-calendar-day-last__dot, .la-calendar-day-last .la-calendar-day-last__fx-dot { animation: none !important; } }
`

export function CalendarDayLastIcon({ size = 24, animate, className, ...props }: CalendarDayLastIconProps) {
  const id = `la-calendar-day-last-${useId().replace(/[^\w-]/g, '')}`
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
      className={`la-calendar-day-last${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <rect x="4" y="10" width="16" height="10" />
        </clipPath>
      </defs>
      <g className="la-calendar-day-last__thud">
        <g className="la-calendar-day-last__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path className="la-calendar-day-last__head" d="M3 9h18" />
          <path className="la-calendar-day-last__fx-leaf" d="M3.5 21h17" />
          <g clipPath={`url(#${id})`}>
            <circle className="la-calendar-day-last__dot" cx="16.5" cy="16.5" r=".5" />
            <circle className="la-calendar-day-last__fx-dot" cx="16.5" cy="16.5" r="1.5" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CalendarDayLastIcon
