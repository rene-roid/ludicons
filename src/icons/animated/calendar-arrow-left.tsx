import type { SVGProps } from 'react'

export interface CalendarArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Previous day: the arrow cocks back and darts left, and yesterday's page comes back: it flies up from below the
// frame, swinging in about its top-left corner (the tear of calendar in reverse), and slaps back onto the pad,
// which jolts under it.
const css = `
.la-calendar-arrow-left { overflow: visible; }
.la-calendar-arrow-left__pad { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-arrow-left__fx-page { transform-box: view-box; transform-origin: 3px 9px; opacity: 0; }
.la-calendar-arrow-left__arrow { transform-box: view-box; transform-origin: 6px 18px; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__pad, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__pad { animation: la-calendar-arrow-left-slap 1.1s both; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__fx-page, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__fx-page { animation: la-calendar-arrow-left-return 1.1s both; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__arrow, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__arrow { animation: la-calendar-arrow-left-dart 1.1s both; }
@keyframes la-calendar-arrow-left-return {
  0%, 14% { opacity: 0; transform: translate(-1px, 17px) rotate(34deg); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  14.1% { opacity: 1; transform: translate(-1px, 17px) rotate(34deg); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  34% { opacity: 1; transform: rotate(16deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41% { opacity: 1; transform: none; }
  41.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-arrow-left-slap {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-calendar-arrow-left-dart {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { transform: translateX(-1.6px); animation-timing-function: ease-in-out; }
  26% { transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-arrow-left .la-calendar-arrow-left__pad, .la-calendar-arrow-left .la-calendar-arrow-left__fx-page, .la-calendar-arrow-left .la-calendar-arrow-left__arrow { animation: none !important; } }
`

export function CalendarArrowLeftIcon({ size = 24, animate, className, ...props }: CalendarArrowLeftIconProps) {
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
      className={`la-calendar-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-arrow-left__pad">
        <path d="M16 2v3" />
        <path d="M21 9H3" />
        <path d="M3 12.34V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7.35" />
        <path d="M8 2v3" />
        <g className="la-calendar-arrow-left__arrow">
          <path d="M3 18h6" />
          <path d="m6 21-3-3 3-3" />
        </g>
        {/* yesterday's page coming back: an exact copy of the page below the header, notch included */}
        <path className="la-calendar-arrow-left__fx-page" d="M3 12.34V9h18v10a2 2 0 0 1-2 2h-7.35" />
      </g>
    </svg>
  )
}

export default CalendarArrowLeftIcon
