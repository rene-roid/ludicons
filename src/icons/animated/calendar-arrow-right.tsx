import type { SVGProps } from 'react'

export interface CalendarArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Moved to later: the arrow draws back, then darts right as the page is turned up over the rings to
// the next one.
const css = `
.la-calendar-arrow-right__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-arrow-right__fx-short, .la-calendar-arrow-right__fx-full { opacity: 0; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__page, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__page { animation: la-calendar-arrow-right-jolt 0.9s both; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__head, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__head { animation: la-calendar-arrow-right-head 0.9s both; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__fx-leaf, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__fx-leaf { animation: la-calendar-arrow-right-leaf 0.9s both; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__fx-short, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__fx-short { animation: la-calendar-arrow-right-short 0.9s both; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__fx-full, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__fx-full { animation: la-calendar-arrow-right-full 0.9s both; }
.la-calendar-arrow-right:hover .la-calendar-arrow-right__arrow, .la-calendar-arrow-right.la-on .la-calendar-arrow-right__arrow { animation: la-calendar-arrow-right-arrow 0.9s both; }
@keyframes la-calendar-arrow-right-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: linear; }
  9.6% { opacity: 1; transform: translateY(-8px) skewY(-13deg); animation-timing-function: ease-out; }
  16.8% { opacity: 1; transform: translateY(-8.6px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  40% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  41.11%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-arrow-right-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  16.8% { opacity: 1; transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  34.4% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  34.84% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-arrow-right-jolt {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  45% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  65.56%, 100% { transform: none; }
}
@keyframes la-calendar-arrow-right-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  9.6%, 100% { opacity: 0; }
}
@keyframes la-calendar-arrow-right-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.6% { opacity: 1; animation-timing-function: steps(1, end); }
  41.11%, 100% { opacity: 0; }
}
@keyframes la-calendar-arrow-right-arrow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16.67% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  38.33% { transform: translateX(1.5px); animation-timing-function: ease-out; }
  50% { transform: translateX(1.5px); animation-timing-function: ease-in-out; }
  84.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-arrow-right .la-calendar-arrow-right__page, .la-calendar-arrow-right .la-calendar-arrow-right__head, .la-calendar-arrow-right .la-calendar-arrow-right__fx-leaf, .la-calendar-arrow-right .la-calendar-arrow-right__fx-short, .la-calendar-arrow-right .la-calendar-arrow-right__fx-full, .la-calendar-arrow-right .la-calendar-arrow-right__arrow { animation: none !important; } }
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
      <g className="la-calendar-arrow-right__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 12.34V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35" />
        <path className="la-calendar-arrow-right__head" d="M3 9h18" />
        {/* the turning leaf's bottom edge: short while it is beside the symbol, full width above it */}
        <g className="la-calendar-arrow-right__fx-leaf">
          <path className="la-calendar-arrow-right__fx-short" d="M3 21h9.37" />
          <path className="la-calendar-arrow-right__fx-full" d="M3.5 21h17" />
        </g>
      </g>
      <g className="la-calendar-arrow-right__arrow">
        <path d="m18 21 3-3h-6" />
        <path d="m21 18-3-3" />
      </g>
    </svg>
  )
}

export default CalendarArrowRightIcon
