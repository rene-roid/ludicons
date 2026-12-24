import { type SVGProps } from 'react'

export interface CalendarsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two calendars become one and two again: the front one drops back onto the one behind until there is a single
// calendar, waits a moment and is drawn out of it again.
const css = `
.la-calendars:hover .la-calendars__front, .la-calendars.la-on .la-calendars__front { animation: la-calendars-front 0.9s both; }
.la-calendars:hover .la-calendars__back, .la-calendars.la-on .la-calendars__back { animation: la-calendars-back 0.9s both; }
@keyframes la-calendars-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32.22%, 46.67% { transform: translate(-6px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-calendars-back {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  31.67% { opacity: 0; animation-timing-function: steps(1, end); }
  47.22%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-calendars .la-calendars__front, .la-calendars .la-calendars__back { animation: none !important; } }
`

export function CalendarsIcon({ size = 24, animate, className, ...props }: CalendarsIconProps) {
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
      className={`la-calendars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendars__back">
        <path d="M15.726 21.01A2 2 0 0 1 14 22H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2" />
        <path d="M2 13h2" />
      </g>
      <g className="la-calendars__front">
        <path d="M12 2v2" />
        <path d="M18 2v2" />
        <path d="M8 8h14" />
        <rect x="8" y="3" width="14" height="14" rx="2" />
      </g>
    </svg>
  )
}

export default CalendarsIcon
