import type { SVGProps } from 'react'

export interface CalendarArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved to earlier: the arrow draws back, then darts left as the last page swings back down from the
// rings and slaps flat.
const css = `
.la-calendar-arrow-left__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-arrow-left__fx-short, .la-calendar-arrow-left__fx-full { opacity: 0; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__page, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__page { animation: la-calendar-arrow-left-jolt 0.9s both; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__head, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__head { animation: la-calendar-arrow-left-head 0.9s both; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__fx-leaf, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__fx-leaf { animation: la-calendar-arrow-left-leaf 0.9s both; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__fx-short, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__fx-short { animation: la-calendar-arrow-left-short 0.9s both; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__fx-full, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__fx-full { animation: la-calendar-arrow-left-full 0.9s both; }
.la-calendar-arrow-left:hover .la-calendar-arrow-left__arrow, .la-calendar-arrow-left.la-on .la-calendar-arrow-left__arrow { animation: la-calendar-arrow-left-arrow 0.9s both; }
@keyframes la-calendar-arrow-left-leaf {
  0% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(-12px); animation-timing-function: ease-out; }
  16.8% { opacity: 1; transform: translateY(-10.9px) skewY(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  40% { opacity: 1; transform: translateY(-4px) skewY(-7deg); animation-timing-function: steps(1, end); }
  40.44%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-arrow-left-head {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1.67% { opacity: 0; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-arrow-left-jolt {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  45% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  65.56%, 100% { transform: none; }
}
@keyframes la-calendar-arrow-left-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.62% { opacity: 1; animation-timing-function: steps(1, end); }
  40%, 100% { opacity: 0; }
}
@keyframes la-calendar-arrow-left-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  25.62%, 100% { opacity: 0; }
}
@keyframes la-calendar-arrow-left-arrow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16.67% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  38.33% { transform: translateX(-1.5px); animation-timing-function: ease-out; }
  50% { transform: translateX(-1.5px); animation-timing-function: ease-in-out; }
  84.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-arrow-left .la-calendar-arrow-left__page, .la-calendar-arrow-left .la-calendar-arrow-left__head, .la-calendar-arrow-left .la-calendar-arrow-left__fx-leaf, .la-calendar-arrow-left .la-calendar-arrow-left__fx-short, .la-calendar-arrow-left .la-calendar-arrow-left__fx-full, .la-calendar-arrow-left .la-calendar-arrow-left__arrow { animation: none !important; } }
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
      <g className="la-calendar-arrow-left__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M3 12.34V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7.35" />
        <path className="la-calendar-arrow-left__head" d="M21 9H3" />
        {/* the turning leaf's bottom edge: short while it is beside the symbol, full width above it */}
        <g className="la-calendar-arrow-left__fx-leaf">
          <path className="la-calendar-arrow-left__fx-short" d="M21 21h-9.35" />
          <path className="la-calendar-arrow-left__fx-full" d="M3.5 21h17" />
        </g>
      </g>
      <g className="la-calendar-arrow-left__arrow">
        <path d="M3 18h6" />
        <path d="m6 21-3-3 3-3" />
      </g>
    </svg>
  )
}

export default CalendarArrowLeftIcon
