import type { SVGProps } from 'react'

export interface CalendarArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next day: the arrow cocks back and darts forward, and the push tears the day's page off: it peels down on the
// right, rips free and drops out of the frame like calendar, while the arrow eases back.
const css = `
.la-calendar-arrow-right { overflow: visible; }
.la-calendar-arrow-right__pad { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-arrow-right__fx-page { transform-box: view-box; transform-origin: 3px 9px; opacity: 0; }
.la-calendar-arrow-right__arrow { transform-box: view-box; transform-origin: 18px 18px; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__pad, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__pad { animation: la-calendar-arrow-right-tug 1.1s both; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__fx-page, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__fx-page { animation: la-calendar-arrow-right-tear 1.1s both; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__arrow, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__arrow { animation: la-calendar-arrow-right-dart 1.1s both; }
@keyframes la-calendar-arrow-right-tear {
  0%, 14% { opacity: 0; transform: none; animation-timing-function: ease-in-out; }
  16% { opacity: 1; }
  26% { opacity: 1; transform: rotate(19deg); animation-timing-function: ease-in-out; }
  31% { opacity: 1; transform: rotate(16deg); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  51% { opacity: 1; transform: translate(-1px, 17px) rotate(34deg); }
  51.1%, 100% { opacity: 0; transform: translate(-1px, 17px) rotate(34deg); }
}
@keyframes la-calendar-arrow-right-tug {
  0%, 14% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  31% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 100% { transform: none; }
}
@keyframes la-calendar-arrow-right-dart {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translateX(1.6px); animation-timing-function: ease-in-out; }
  26% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-arrow-right .la-calendar-arrow-right__pad, .la-calendar-arrow-right .la-calendar-arrow-right__fx-page, .la-calendar-arrow-right .la-calendar-arrow-right__arrow { animation: none !important; } }
`

export function CalendarArrowRightIcon({ size = 24, animate, className, ...props }: CalendarArrowRightIconProps) {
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
      className={`la-calendar-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-arrow-right__pad">
        <path d="M16 2v3" />
        <path d="M21 12.34V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35" />
        <path d="M3 9h18" />
        <path d="M8 2v3" />
        <g className="la-calendar-arrow-right__arrow">
          <path d="m18 21 3-3h-6" />
          <path d="m21 18-3-3" />
        </g>
        {/* the day's page being torn off: an exact copy of the page below the header, notch included */}
        <path className="la-calendar-arrow-right__fx-page" d="M12.35 21H5a2 2 0 0 1-2-2V9h18v3.34" />
      </g>
    </svg>
  )
}

export default CalendarArrowRightIcon
