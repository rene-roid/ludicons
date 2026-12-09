import type { SVGProps } from 'react'

export interface CalendarXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crossed off: the day's X is rubbed out, back to where each stroke began, and the day sits clean a
// beat; then it is crossed off again with two hard, fast pen strokes, each one laid down thick and
// drying to its line.
const css = `
.la-calendar-x:hover .la-calendar-x__a, .la-calendar-x.la-on .la-calendar-x__a { animation: la-calendar-x-a 1s both; }
.la-calendar-x:hover .la-calendar-x__b, .la-calendar-x.la-on .la-calendar-x__b { animation: la-calendar-x-b 1s both; }
@keyframes la-calendar-x-a {
  0%, 6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  18% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; stroke-width: 2px; }
  34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.8px; animation-timing-function: ease-out; }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-calendar-x-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; stroke-width: 2px; }
  52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.8px; animation-timing-function: ease-out; }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x .la-calendar-x__a, .la-calendar-x .la-calendar-x__b { animation: none !important; } }
`

export function CalendarXIcon({ size = 24, animate, className, ...props }: CalendarXIconProps) {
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
      className={`la-calendar-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      {/* written like a hand writes an X: \ first, then / from its top */}
      <path className="la-calendar-x__b" pathLength={1} d="m14 13-4 4" />
      <path className="la-calendar-x__a" pathLength={1} d="m10 13 4 4" />
    </svg>
  )
}

export default CalendarXIcon
