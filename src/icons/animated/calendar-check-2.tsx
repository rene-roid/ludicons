import type { SVGProps } from 'react'

export interface CalendarCheck2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Confirmed: the corner tick is rubbed back to the start of its short leg and the corner sits empty a beat;
// then the pen ticks it again, pressing down the short leg slowly and flicking the long stroke out so
// fast that the flick carries the whole tick up about its corner before it settles.
const css = `
.la-calendar-check-2__flick { transform-box: view-box; transform-origin: 18px 21px; }
.la-calendar-check-2:hover .la-calendar-check-2__tick, .la-calendar-check-2.la-on .la-calendar-check-2__tick { animation: la-calendar-check-2-tick 1s both; }
.la-calendar-check-2:hover .la-calendar-check-2__flick, .la-calendar-check-2.la-on .la-calendar-check-2__flick { animation: la-calendar-check-2-flick 1s both; }
@keyframes la-calendar-check-2-tick {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  22%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.75, 0, .95, .45); }
  58%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-check-2-flick {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .9, .6); }
  60% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check-2 .la-calendar-check-2__tick, .la-calendar-check-2 .la-calendar-check-2__flick { animation: none !important; } }
`

export function CalendarCheck2Icon({ size = 24, animate, className, ...props }: CalendarCheck2IconProps) {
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
      className={`la-calendar-check-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M19 3H5" />
      <path d="M21 13V5" />
      <path d="M21 5a2 2 0 0 0-2-2" />
      <path d="M3 19a2 2 0 0 0 2 2" />
      <path d="M3 5v14" />
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M16 2v3" />
      <path d="M3 9h18" />
      <path d="M5 21h7.5" />
      <path d="M8 2v3" />
      <g className="la-calendar-check-2__flick">
        <path className="la-calendar-check-2__tick" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
    </svg>
  )
}

export default CalendarCheck2Icon
