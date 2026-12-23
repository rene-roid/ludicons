import type { SVGProps } from 'react'

export interface CalendarChevronsRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skipping ahead: the chevrons draw back, then rush right, and two pages in a row are turned up over
// the rings.
const css = `
.la-calendar-chevrons-right__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-chevrons-right__fx-short, .la-calendar-chevrons-right__fx-full { opacity: 0; }
.la-calendar-chevrons-right:hover .la-calendar-chevrons-right__page, .la-calendar-chevrons-right.la-on .la-calendar-chevrons-right__page { animation: la-calendar-chevrons-right-jolt 1.05s both; }
.la-calendar-chevrons-right:hover .la-calendar-chevrons-right__head, .la-calendar-chevrons-right.la-on .la-calendar-chevrons-right__head { animation: la-calendar-chevrons-right-head 1.05s both; }
.la-calendar-chevrons-right:hover .la-calendar-chevrons-right__fx-leaf, .la-calendar-chevrons-right.la-on .la-calendar-chevrons-right__fx-leaf { animation: la-calendar-chevrons-right-leaf 1.05s both; }
.la-calendar-chevrons-right:hover .la-calendar-chevrons-right__fx-short, .la-calendar-chevrons-right.la-on .la-calendar-chevrons-right__fx-short { animation: la-calendar-chevrons-right-short 1.05s both; }
.la-calendar-chevrons-right:hover .la-calendar-chevrons-right__fx-full, .la-calendar-chevrons-right.la-on .la-calendar-chevrons-right__fx-full { animation: la-calendar-chevrons-right-full 1.05s both; }
.la-calendar-chevrons-right:hover .la-calendar-chevrons-right__edge, .la-calendar-chevrons-right.la-on .la-calendar-chevrons-right__edge { animation: la-calendar-chevrons-right-edge 1.05s both; }
.la-calendar-chevrons-right:hover .la-calendar-chevrons-right__chevs, .la-calendar-chevrons-right.la-on .la-calendar-chevrons-right__chevs { animation: la-calendar-chevrons-right-chevs 1.05s both; }
@keyframes la-calendar-chevrons-right-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: linear; }
  7.31% { opacity: 1; transform: translateY(-8.9px) skewY(-13deg); animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-9.5px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30.48% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  31.43% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  34.29% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: linear; }
  38.74% { opacity: 1; transform: translateY(-8.9px) skewY(-13deg); animation-timing-function: ease-out; }
  44.23% { opacity: 1; transform: translateY(-9.5px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  61.9% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  62.86%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-chevrons-right-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.21% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  26.59% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  31.43% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  44.23% { opacity: 1; transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  57.64% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  58.02% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  61.9%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-chevrons-right-jolt {
  0%, 30.48% { transform: none; animation-timing-function: ease-out; }
  34.76% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  44.76% { transform: none; }
  61.9% { transform: none; animation-timing-function: ease-out; }
  66.19% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  83.81%, 100% { transform: none; }
}
@keyframes la-calendar-chevrons-right-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.86% { opacity: 1; animation-timing-function: steps(1, end); }
  7.31% { opacity: 0; animation-timing-function: steps(1, end); }
  34.29% { opacity: 1; animation-timing-function: steps(1, end); }
  38.74%, 100% { opacity: 0; }
}
@keyframes la-calendar-chevrons-right-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.31% { opacity: 1; animation-timing-function: steps(1, end); }
  31.43% { opacity: 0; animation-timing-function: steps(1, end); }
  38.74% { opacity: 1; animation-timing-function: steps(1, end); }
  62.86%, 100% { opacity: 0; }
}
@keyframes la-calendar-chevrons-right-chevs {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14.29% { transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  31.43% { transform: translateX(0.9px); animation-timing-function: ease-out; }
  40% { transform: translateX(0.9px); animation-timing-function: ease-in-out; }
  72.38%, 100% { transform: none; }
}
@keyframes la-calendar-chevrons-right-edge {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: ease-in-out; }
  14.29% { stroke-dasharray: 0.937 2; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  28.57%, 100% { stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-chevrons-right .la-calendar-chevrons-right__page, .la-calendar-chevrons-right .la-calendar-chevrons-right__head, .la-calendar-chevrons-right .la-calendar-chevrons-right__fx-leaf, .la-calendar-chevrons-right .la-calendar-chevrons-right__fx-short, .la-calendar-chevrons-right .la-calendar-chevrons-right__fx-full, .la-calendar-chevrons-right .la-calendar-chevrons-right__edge, .la-calendar-chevrons-right .la-calendar-chevrons-right__chevs { animation: none !important; } }
`

export function CalendarChevronsRightIcon({ size = 24, animate, className, ...props }: CalendarChevronsRightIconProps) {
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
      className={`la-calendar-chevrons-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-chevrons-right__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path className="la-calendar-chevrons-right__edge" pathLength={1} d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4" />
        <path className="la-calendar-chevrons-right__head" d="M3 9h18" />
        {/* the turning leaf's bottom edge: short while it is beside the symbol, full width above it */}
        <g className="la-calendar-chevrons-right__fx-leaf">
          <path className="la-calendar-chevrons-right__fx-short" d="M3 21h6" />
          <path className="la-calendar-chevrons-right__fx-full" d="M3.5 21h17" />
        </g>
      </g>
      <g className="la-calendar-chevrons-right__chevs">
        <path d="m13 21 3-3-3-3" />
        <path d="m19 21 3-3-3-3" />
      </g>
    </svg>
  )
}

export default CalendarChevronsRightIcon
