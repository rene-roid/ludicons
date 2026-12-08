import type { SVGProps } from 'react'

export interface Calendar1IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The first of the month: the date is wiped back up its stroke as the old page is tugged; the page peels down on
// the right, rips free and drops out of the frame like calendar, and a 1 is written on the fresh page.
const css = `
.la-calendar-1 { overflow: visible; }
.la-calendar-1__pad { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-1__fx-page { transform-box: view-box; transform-origin: 3px 9px; opacity: 0; }
.la-calendar-1:hover .la-calendar-1__pad, .la-calendar-1.la-on .la-calendar-1__pad { animation: la-calendar-1-tug 1.2s both; }
.la-calendar-1:hover .la-calendar-1__fx-page, .la-calendar-1.la-on .la-calendar-1__fx-page { animation: la-calendar-1-tear 1.2s both; }
.la-calendar-1:hover .la-calendar-1__one, .la-calendar-1.la-on .la-calendar-1__one { animation: la-calendar-1-write 1.2s both; }
@keyframes la-calendar-1-tear {
  0%, 4% { opacity: 0; transform: none; animation-timing-function: ease-in-out; }
  6% { opacity: 1; }
  19% { opacity: 1; transform: rotate(19deg); animation-timing-function: ease-in-out; }
  25% { opacity: 1; transform: rotate(16deg); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  45% { opacity: 1; transform: translate(-1px, 17px) rotate(34deg); }
  45.1%, 100% { opacity: 0; transform: translate(-1px, 17px) rotate(34deg); }
}
@keyframes la-calendar-1-tug {
  0%, 4% { transform: none; animation-timing-function: ease-in-out; }
  19% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  25% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 100% { transform: none; }
}
@keyframes la-calendar-1-write {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12%, 48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-1 .la-calendar-1__pad, .la-calendar-1 .la-calendar-1__fx-page, .la-calendar-1 .la-calendar-1__one { animation: none !important; } }
`

export function Calendar1Icon({ size = 24, animate, className, ...props }: Calendar1IconProps) {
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
      className={`la-calendar-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-1__pad">
        <path className="la-calendar-1__one" pathLength={1} d="M11 13h1v4" />
        <path d="M16 2v3" />
        <path d="M3 9h18" />
        <path d="M8 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        {/* the old page being torn off: an exact copy of the page below the header */}
        <path className="la-calendar-1__fx-page" d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </g>
    </svg>
  )
}

export default Calendar1Icon
