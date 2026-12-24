import { type SVGProps, useId } from 'react'

export interface CalendarDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something new on the calendar: a page is turned up over the rings, and as the fresh page lies down ink closes in on
// the round badge from its rim until it is solid, holds, and opens up again.
const css = `
.la-calendar-dot .la-calendar-dot__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-dot .la-calendar-dot__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-dot .la-calendar-dot__fx-ink { opacity: 0; }
.la-calendar-dot .la-calendar-dot__hole { transform-box: view-box; transform-origin: 18px 18px; }
.la-calendar-dot:hover .la-calendar-dot__page, .la-calendar-dot.la-on .la-calendar-dot__page { animation: la-calendar-dot-page 0.9s both; }
.la-calendar-dot:hover .la-calendar-dot__head, .la-calendar-dot.la-on .la-calendar-dot__head { animation: la-calendar-dot-head 0.9s both; }
.la-calendar-dot:hover .la-calendar-dot__fx-leaf, .la-calendar-dot.la-on .la-calendar-dot__fx-leaf { animation: la-calendar-dot-fx-leaf 0.9s both; }
.la-calendar-dot:hover .la-calendar-dot__fx-ink, .la-calendar-dot.la-on .la-calendar-dot__fx-ink { animation: la-calendar-dot-fx-ink 0.9s both; }
.la-calendar-dot:hover .la-calendar-dot__hole, .la-calendar-dot.la-on .la-calendar-dot__hole { animation: la-calendar-dot-hole 0.9s both; }
@keyframes la-calendar-dot-page {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  45.56% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  65.56%, 100% { transform: none; }
}
@keyframes la-calendar-dot-head {
  0% { transform: none; animation-timing-function: ease-out; }
  14.4% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  40% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  40.11%, 100% { transform: none; }
}
@keyframes la-calendar-dot-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.22% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  14.4% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  40% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  41.11%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-dot-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67%, 100% { opacity: 0; }
}
@keyframes la-calendar-dot-hole {
  0%, 36.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.56%, 71.11% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-dot .la-calendar-dot__page, .la-calendar-dot .la-calendar-dot__head, .la-calendar-dot .la-calendar-dot__fx-leaf, .la-calendar-dot .la-calendar-dot__fx-ink, .la-calendar-dot .la-calendar-dot__hole { animation: none !important; } }
`

export function CalendarDotIcon({ size = 24, animate, className, ...props }: CalendarDotIconProps) {
  const id = `la-calendar-dot-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-calendar-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-beside`}>
          <path d="M0 0h24v12.6H12.7V24H0z" />
        </clipPath>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-calendar-dot__hole" cx="18" cy="18" r="2.1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-calendar-dot__page">
        <path d="M8 2v3" />
        <path d="M16 5V2" />
        <path d="M21 11.675V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.675" />
        <path className="la-calendar-dot__head" d="M3 9h18" />
        <g clipPath={`url(#${id}-beside)`}>
          <path className="la-calendar-dot__fx-leaf" d="M3.5 21h17" />
        </g>
      </g>
      <circle cx="18" cy="18" r="3" />
      <g mask={`url(#${id}-hollow)`}>
        <circle className="la-calendar-dot__fx-ink" fill="currentColor" stroke="none" cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default CalendarDotIcon
