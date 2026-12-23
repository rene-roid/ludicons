import type { SVGProps } from 'react'

export interface CalendarChevronsLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skipping back: the chevrons draw back, then rush left, and two pages in a row swing back down from
// the rings and slap flat.
const css = `
.la-calendar-chevrons-left__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-chevrons-left__fx-short, .la-calendar-chevrons-left__fx-full { opacity: 0; }
.la-calendar-chevrons-left:hover .la-calendar-chevrons-left__page, .la-calendar-chevrons-left.la-on .la-calendar-chevrons-left__page { animation: la-calendar-chevrons-left-jolt 1.05s both; }
.la-calendar-chevrons-left:hover .la-calendar-chevrons-left__head, .la-calendar-chevrons-left.la-on .la-calendar-chevrons-left__head { animation: la-calendar-chevrons-left-head 1.05s both; }
.la-calendar-chevrons-left:hover .la-calendar-chevrons-left__fx-leaf, .la-calendar-chevrons-left.la-on .la-calendar-chevrons-left__fx-leaf { animation: la-calendar-chevrons-left-leaf 1.05s both; }
.la-calendar-chevrons-left:hover .la-calendar-chevrons-left__fx-short, .la-calendar-chevrons-left.la-on .la-calendar-chevrons-left__fx-short { animation: la-calendar-chevrons-left-short 1.05s both; }
.la-calendar-chevrons-left:hover .la-calendar-chevrons-left__fx-full, .la-calendar-chevrons-left.la-on .la-calendar-chevrons-left__fx-full { animation: la-calendar-chevrons-left-full 1.05s both; }
.la-calendar-chevrons-left:hover .la-calendar-chevrons-left__edge, .la-calendar-chevrons-left.la-on .la-calendar-chevrons-left__edge { animation: la-calendar-chevrons-left-edge 1.05s both; }
.la-calendar-chevrons-left:hover .la-calendar-chevrons-left__chevs, .la-calendar-chevrons-left.la-on .la-calendar-chevrons-left__chevs { animation: la-calendar-chevrons-left-chevs 1.05s both; }
@keyframes la-calendar-chevrons-left-leaf {
  0% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  1.43% { opacity: 1; transform: translateY(-12px); animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-10.9px) skewY(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  30.48% { opacity: 1; transform: translateY(-4px) skewY(-7deg); animation-timing-function: steps(1, end); }
  30.86% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  32.86% { opacity: 1; transform: translateY(-12px); animation-timing-function: ease-out; }
  44.23% { opacity: 1; transform: translateY(-10.9px) skewY(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  61.9% { opacity: 1; transform: translateY(-4px) skewY(-7deg); animation-timing-function: steps(1, end); }
  62.29%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-chevrons-left-head {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  1.43% { opacity: 0; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  15.24% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  30.48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  32.86% { opacity: 0; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  61.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-chevrons-left-jolt {
  0%, 30.48% { transform: none; animation-timing-function: ease-out; }
  34.76% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  44.76% { transform: none; }
  61.9% { transform: none; animation-timing-function: ease-out; }
  66.19% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  83.81%, 100% { transform: none; }
}
@keyframes la-calendar-chevrons-left-short {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.99% { opacity: 1; animation-timing-function: steps(1, end); }
  30.48% { opacity: 0; animation-timing-function: steps(1, end); }
  50.42% { opacity: 1; animation-timing-function: steps(1, end); }
  61.9%, 100% { opacity: 0; }
}
@keyframes la-calendar-chevrons-left-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.43% { opacity: 1; animation-timing-function: steps(1, end); }
  18.99% { opacity: 0; animation-timing-function: steps(1, end); }
  32.86% { opacity: 1; animation-timing-function: steps(1, end); }
  50.42%, 100% { opacity: 0; }
}
@keyframes la-calendar-chevrons-left-chevs {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14.29% { transform: translateX(3.4px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  31.43% { transform: translateX(-0.9px); animation-timing-function: ease-out; }
  40% { transform: translateX(-0.9px); animation-timing-function: ease-in-out; }
  72.38%, 100% { transform: none; }
}
@keyframes la-calendar-chevrons-left-edge {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: ease-in-out; }
  14.29% { stroke-dasharray: 0.937 2; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  28.57%, 100% { stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-chevrons-left .la-calendar-chevrons-left__page, .la-calendar-chevrons-left .la-calendar-chevrons-left__head, .la-calendar-chevrons-left .la-calendar-chevrons-left__fx-leaf, .la-calendar-chevrons-left .la-calendar-chevrons-left__fx-short, .la-calendar-chevrons-left .la-calendar-chevrons-left__fx-full, .la-calendar-chevrons-left .la-calendar-chevrons-left__edge, .la-calendar-chevrons-left .la-calendar-chevrons-left__chevs { animation: none !important; } }
`

export function CalendarChevronsLeftIcon({ size = 24, animate, className, ...props }: CalendarChevronsLeftIconProps) {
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
      className={`la-calendar-chevrons-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-chevrons-left__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path className="la-calendar-chevrons-left__edge" pathLength={1} d="M3 11.5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <path className="la-calendar-chevrons-left__head" d="M21 9H3" />
        {/* the turning leaf's bottom edge: short while it is beside the symbol, full width above it */}
        <g className="la-calendar-chevrons-left__fx-leaf">
          <path className="la-calendar-chevrons-left__fx-short" d="M21 21h-6" />
          <path className="la-calendar-chevrons-left__fx-full" d="M3.5 21h17" />
        </g>
      </g>
      <g className="la-calendar-chevrons-left__chevs">
        <path d="m11 21-3-3 3-3" />
        <path d="m5 21-3-3 3-3" />
      </g>
    </svg>
  )
}

export default CalendarChevronsLeftIcon
