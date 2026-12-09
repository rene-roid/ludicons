import type { SVGProps } from 'react'

export interface CalendarX2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cancelled: the corner X is rubbed out, back to where each stroke began, and the date sits clean a
// beat; then it is crossed out again with two hard, fast pen strokes, each one laid down thick and
// drying to its line.
const css = `
.la-calendar-x-2:hover .la-calendar-x-2__a, .la-calendar-x-2.la-on .la-calendar-x-2__a { animation: la-calendar-x-2-a 1s both; }
.la-calendar-x-2:hover .la-calendar-x-2__b, .la-calendar-x-2.la-on .la-calendar-x-2__b { animation: la-calendar-x-2-b 1s both; }
@keyframes la-calendar-x-2-a {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; stroke-width: 2px; }
  34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.8px; animation-timing-function: ease-out; }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-calendar-x-2-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; stroke-width: 2px; }
  52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.8px; animation-timing-function: ease-out; }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x-2 .la-calendar-x-2__a, .la-calendar-x-2 .la-calendar-x-2__b { animation: none !important; } }
`

export function CalendarX2Icon({ size = 24, animate, className, ...props }: CalendarX2IconProps) {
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
      className={`la-calendar-x-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 2v3" />
      <path d="M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
      {/* the \ stroke first, then / from its top: that path runs upward, so it is drawn from its end (negative offsets) */}
      <path className="la-calendar-x-2__a" pathLength={1} d="m17 16 5 5" />
      <path className="la-calendar-x-2__b" pathLength={1} d="m17 21 5-5" />
    </svg>
  )
}

export default CalendarX2Icon
