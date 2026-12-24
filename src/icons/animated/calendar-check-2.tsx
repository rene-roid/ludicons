import { type SVGProps, useId } from 'react'

export interface CalendarCheck2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day ticked off: the page is turned up over the rings while the tick is drawn back, and as the fresh page lies down
// the tick is flicked out again in one stroke.
const css = `
.la-calendar-check-2 .la-calendar-check-2__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-check-2 .la-calendar-check-2__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-check-2:hover .la-calendar-check-2__page, .la-calendar-check-2.la-on .la-calendar-check-2__page { animation: la-calendar-check-2-page 0.72s both; }
.la-calendar-check-2:hover .la-calendar-check-2__head, .la-calendar-check-2.la-on .la-calendar-check-2__head { animation: la-calendar-check-2-head 0.72s both; }
.la-calendar-check-2:hover .la-calendar-check-2__fx-leaf, .la-calendar-check-2.la-on .la-calendar-check-2__fx-leaf { animation: la-calendar-check-2-fx-leaf 0.72s both; }
.la-calendar-check-2:hover .la-calendar-check-2__tick, .la-calendar-check-2.la-on .la-calendar-check-2__tick { animation: la-calendar-check-2-tick 0.72s both; }
@keyframes la-calendar-check-2-page {
  0%, 50% { transform: none; animation-timing-function: ease-out; }
  56.94% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  81.94%, 100% { transform: none; }
}
@keyframes la-calendar-check-2-head {
  0% { transform: none; animation-timing-function: ease-out; }
  18% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  50% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  50.14%, 100% { transform: none; }
}
@keyframes la-calendar-check-2-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.78% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  18% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  50% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  51.39%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-check-2-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.56%, 51.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check-2 .la-calendar-check-2__page, .la-calendar-check-2 .la-calendar-check-2__head, .la-calendar-check-2 .la-calendar-check-2__fx-leaf, .la-calendar-check-2 .la-calendar-check-2__tick { animation: none !important; } }
`

export function CalendarCheck2Icon({ size = 24, animate, className, ...props }: CalendarCheck2IconProps) {
  const id = `la-calendar-check-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={`${id}-beside`}>
          <path d="M0 0h24v14H13.5V24H0z" />
        </clipPath>
      </defs>
      <g className="la-calendar-check-2__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M5 3a2 2 0 0 0-2 2" />
        <path d="M19 3H5" />
        <path d="M21 5a2 2 0 0 0-2-2" />
        <path d="M21 13V5" />
        <path d="M3 5v14" />
        <path d="M3 19a2 2 0 0 0 2 2" />
        <path d="M5 21h7.5" />
        <path className="la-calendar-check-2__head" d="M3 9h18" />
        <g clipPath={`url(#${id}-beside)`}>
          <path className="la-calendar-check-2__fx-leaf" d="M3.5 21h17" />
        </g>
      </g>
      <path className="la-calendar-check-2__tick" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default CalendarCheck2Icon
