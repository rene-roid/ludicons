import type { SVGProps } from 'react'

export interface CalendarCheck2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more day done: the page is turned up over the rings and the tick draws back, then flicks out again
// on the fresh page, and the calendar dips under the stroke.
const css = `
.la-calendar-check-2__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-check-2__fx-short, .la-calendar-check-2__fx-full { opacity: 0; }
.la-calendar-check-2:hover .la-calendar-check-2__page, .la-calendar-check-2.la-on .la-calendar-check-2__page { animation: la-calendar-check-2-jolt 1s both; }
.la-calendar-check-2:hover .la-calendar-check-2__head, .la-calendar-check-2.la-on .la-calendar-check-2__head { animation: la-calendar-check-2-head 1s both; }
.la-calendar-check-2:hover .la-calendar-check-2__fx-leaf, .la-calendar-check-2.la-on .la-calendar-check-2__fx-leaf { animation: la-calendar-check-2-leaf 1s both; }
.la-calendar-check-2:hover .la-calendar-check-2__fx-short, .la-calendar-check-2.la-on .la-calendar-check-2__fx-short { animation: la-calendar-check-2-short 1s both; }
.la-calendar-check-2:hover .la-calendar-check-2__fx-full, .la-calendar-check-2.la-on .la-calendar-check-2__fx-full { animation: la-calendar-check-2-full 1s both; }
.la-calendar-check-2:hover .la-calendar-check-2__check, .la-calendar-check-2.la-on .la-calendar-check-2__check { animation: la-calendar-check-2-check 1s both; }
.la-calendar-check-2:hover .la-calendar-check-2__thud, .la-calendar-check-2.la-on .la-calendar-check-2__thud { animation: la-calendar-check-2-thud 1s both; }
@keyframes la-calendar-check-2-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: linear; }
  8.64% { opacity: 1; transform: translateY(-8px) skewY(-13deg); animation-timing-function: ease-out; }
  15.12% { opacity: 1; transform: translateY(-8.6px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  36% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  37%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-check-2-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  15.12% { opacity: 1; transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30.96% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  31.36% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-check-2-jolt {
  0%, 36% { transform: none; animation-timing-function: ease-out; }
  40.5% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  59%, 100% { transform: none; }
}
@keyframes la-calendar-check-2-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  8.64%, 100% { opacity: 0; }
}
@keyframes la-calendar-check-2-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.64% { opacity: 1; animation-timing-function: steps(1, end); }
  37%, 100% { opacity: 0; }
}
@keyframes la-calendar-check-2-check {
  0%, 26% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  44%, 48% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  62%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-calendar-check-2-thud {
  0%, 59% { transform: none; animation-timing-function: ease-out; }
  64% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check-2 .la-calendar-check-2__page, .la-calendar-check-2 .la-calendar-check-2__head, .la-calendar-check-2 .la-calendar-check-2__fx-leaf, .la-calendar-check-2 .la-calendar-check-2__fx-short, .la-calendar-check-2 .la-calendar-check-2__fx-full, .la-calendar-check-2 .la-calendar-check-2__check, .la-calendar-check-2 .la-calendar-check-2__thud { animation: none !important; } }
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
      <g className="la-calendar-check-2__thud">
        <g className="la-calendar-check-2__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <path d="M19 3H5" />
          <path d="M21 13V5" />
          <path d="M21 5a2 2 0 0 0-2-2" />
          <path d="M3 19a2 2 0 0 0 2 2" />
          <path d="M3 5v14" />
          <path d="M5 3a2 2 0 0 0-2 2" />
          <path d="M5 21h7.5" />
          <path className="la-calendar-check-2__head" d="M3 9h18" />
          {/* the turning leaf's bottom edge: short while it is beside the symbol, full width above it */}
          <g className="la-calendar-check-2__fx-leaf">
            <path className="la-calendar-check-2__fx-short" d="M3 21h9.5" />
            <path className="la-calendar-check-2__fx-full" d="M3.5 21h17" />
          </g>
        </g>
        <path className="la-calendar-check-2__check" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
    </svg>
  )
}

export default CalendarCheck2Icon
