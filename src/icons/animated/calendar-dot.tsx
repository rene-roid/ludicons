import { useId, type SVGProps } from 'react'

export interface CalendarDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something new on the calendar: a page is turned up over the rings, and as the fresh page lands, the round badge
// in its corner floods solid from its centre like an unread notification, holds, then clears from the middle out:
// read.
const css = `
.la-calendar-dot .la-calendar-dot__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-dot .la-calendar-dot__fx-short, .la-calendar-dot .la-calendar-dot__fx-full { opacity: 0; }
.la-calendar-dot:hover .la-calendar-dot__fx-short, .la-calendar-dot.la-on .la-calendar-dot__fx-short { animation: la-calendar-dot-short 1.1s both; }
.la-calendar-dot:hover .la-calendar-dot__fx-full, .la-calendar-dot.la-on .la-calendar-dot__fx-full { animation: la-calendar-dot-full 1.1s both; }
.la-calendar-dot .la-calendar-dot__fx-ink { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-calendar-dot .la-calendar-dot__hole { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-calendar-dot:hover .la-calendar-dot__page, .la-calendar-dot.la-on .la-calendar-dot__page { animation: la-calendar-dot-jolt 1.1s both; }
.la-calendar-dot:hover .la-calendar-dot__head, .la-calendar-dot.la-on .la-calendar-dot__head { animation: la-calendar-dot-head 1.1s both; }
.la-calendar-dot:hover .la-calendar-dot__fx-leaf, .la-calendar-dot.la-on .la-calendar-dot__fx-leaf { animation: la-calendar-dot-leaf 1.1s both; }
.la-calendar-dot:hover .la-calendar-dot__fx-ink, .la-calendar-dot.la-on .la-calendar-dot__fx-ink { animation: la-calendar-dot-ink 1.1s both; }
.la-calendar-dot:hover .la-calendar-dot__hole, .la-calendar-dot.la-on .la-calendar-dot__hole { animation: la-calendar-dot-hole 1.1s both; }
@keyframes la-calendar-dot-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.73% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  13% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30.9% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  31.8%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-dot-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.73% { opacity: 1; animation-timing-function: steps(1, end); }
  24.8%, 100% { opacity: 0; }
}
@keyframes la-calendar-dot-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.8% { opacity: 1; animation-timing-function: steps(1, end); }
  31.8%, 100% { opacity: 0; }
}
@keyframes la-calendar-dot-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  13% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.55% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  26.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.9%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-dot-jolt {
  0%, 30.9% { transform: none; animation-timing-function: ease-out; }
  35% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  44.5%, 100% { transform: none; }
}
@keyframes la-calendar-dot-ink {
  0%, 30.9% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  31% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 81.8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  81.9%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-dot-hole {
  0%, 66% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  81.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-dot .la-calendar-dot__page, .la-calendar-dot .la-calendar-dot__head, .la-calendar-dot .la-calendar-dot__fx-leaf, .la-calendar-dot .la-calendar-dot__fx-short, .la-calendar-dot .la-calendar-dot__fx-full, .la-calendar-dot .la-calendar-dot__fx-ink, .la-calendar-dot .la-calendar-dot__hole { animation: none !important; } }
`

export function CalendarDotIcon({ size = 24, animate, className, ...props }: CalendarDotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <mask id={`la-calendar-dot-read-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-calendar-dot__hole" cx="18" cy="18" r="2.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-calendar-dot__page">
        <path d="M16 5V2" />
        <path d="M21 11.675V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.675" />
        <path className="la-calendar-dot__head" d="M3 9h18" />
        <path d="M8 2v3" />
        {/* the turning leaf's bottom edge: as short as the outline's while it is beside the badge, full width above it */}
        <g className="la-calendar-dot__fx-leaf">
          <path className="la-calendar-dot__fx-short" d="M3.5 21h8.175" />
          <path className="la-calendar-dot__fx-full" d="M3.5 21h17" />
        </g>
      </g>
      <circle cx="18" cy="18" r="3" />
      <g mask={`url(#la-calendar-dot-read-${uid})`}>
        <circle className="la-calendar-dot__fx-ink" cx="18" cy="18" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CalendarDotIcon
