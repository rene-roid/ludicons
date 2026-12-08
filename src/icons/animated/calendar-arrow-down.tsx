import type { SVGProps } from 'react'

export interface CalendarArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pulled down: the arrow cocks up and pumps down, and the day's page goes with it: tugged until the pad gives,
// it tears off along the header and drops straight down out of the frame while the arrow eases back.
const css = `
.la-calendar-arrow-down { overflow: visible; }
.la-calendar-arrow-down__pad { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-arrow-down__fx-page { transform-box: view-box; transform-origin: 3px 9px; opacity: 0; }
.la-calendar-arrow-down__arrow { transform-box: view-box; transform-origin: 18px 18px; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__pad, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__pad { animation: la-calendar-arrow-down-tug 1.1s both; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__fx-page, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__fx-page { animation: la-calendar-arrow-down-drop 1.1s both; }
.la-calendar-arrow-down:hover .la-calendar-arrow-down__arrow, .la-calendar-arrow-down.la-on .la-calendar-arrow-down__arrow { animation: la-calendar-arrow-down-pump 1.1s both; }
@keyframes la-calendar-arrow-down-drop {
  0%, 14% { opacity: 0; transform: none; animation-timing-function: ease-in-out; }
  16% { opacity: 1; }
  26% { opacity: 1; transform: translateY(.8px); animation-timing-function: ease-in-out; }
  32% { opacity: 1; transform: translateY(.6px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  52% { opacity: 1; transform: translateY(17px) rotate(-10deg); }
  52.1%, 100% { opacity: 0; transform: translateY(17px) rotate(-10deg); }
}
@keyframes la-calendar-arrow-down-tug {
  0%, 14% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  32% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { transform: none; }
}
@keyframes la-calendar-arrow-down-pump {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translateY(1.5px); animation-timing-function: ease-in-out; }
  30% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-arrow-down .la-calendar-arrow-down__pad, .la-calendar-arrow-down .la-calendar-arrow-down__fx-page, .la-calendar-arrow-down .la-calendar-arrow-down__arrow { animation: none !important; } }
`

export function CalendarArrowDownIcon({ size = 24, animate, className, ...props }: CalendarArrowDownIconProps) {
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
      className={`la-calendar-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-arrow-down__pad">
        <path d="M16 2v3" />
        <path d="M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.37" />
        <path d="M3 9h18" />
        <path d="M8 2v3" />
        <g className="la-calendar-arrow-down__arrow">
          <path d="m15 18 3 3v-6" />
          <path d="m18 21 3-3" />
        </g>
        {/* the day's page being pulled off: an exact copy of the page below the header, notch included */}
        <path className="la-calendar-arrow-down__fx-page" d="M12.37 21H5a2 2 0 0 1-2-2V9h18v3.343" />
      </g>
    </svg>
  )
}

export default CalendarArrowDownIcon
