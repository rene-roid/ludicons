import { useId, type SVGProps } from 'react'

export interface CalendarDaysIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new month: the old days drop out through the bottom of the page, and the new days fall in one by
// one from under the header, filling the bottom week first and then the top one, each landing in place.
const css = `
.la-calendar-days:hover .la-calendar-days__d1, .la-calendar-days.la-on .la-calendar-days__d1 { animation: la-calendar-days-d1 1s both; }
.la-calendar-days:hover .la-calendar-days__d2, .la-calendar-days.la-on .la-calendar-days__d2 { animation: la-calendar-days-d2 1s both; }
.la-calendar-days:hover .la-calendar-days__d3, .la-calendar-days.la-on .la-calendar-days__d3 { animation: la-calendar-days-d3 1s both; }
.la-calendar-days:hover .la-calendar-days__d4, .la-calendar-days.la-on .la-calendar-days__d4 { animation: la-calendar-days-d4 1s both; }
.la-calendar-days:hover .la-calendar-days__d5, .la-calendar-days.la-on .la-calendar-days__d5 { animation: la-calendar-days-d5 1s both; }
.la-calendar-days:hover .la-calendar-days__d6, .la-calendar-days.la-on .la-calendar-days__d6 { animation: la-calendar-days-d6 1s both; }
@keyframes la-calendar-days-d1 {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  23% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  24%, 40% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  52%, 100% { transform: none; }
}
@keyframes la-calendar-days-d2 {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  23% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  24%, 46% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-calendar-days-d3 {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  23% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  24%, 52% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  64%, 100% { transform: none; }
}
@keyframes la-calendar-days-d4 {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  20% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  21%, 22% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  34%, 100% { transform: none; }
}
@keyframes la-calendar-days-d5 {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  20% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  21%, 28% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  40%, 100% { transform: none; }
}
@keyframes la-calendar-days-d6 {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  20% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  21%, 34% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.55, 0, 1, .6); }
  46%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-days .la-calendar-days__d1, .la-calendar-days .la-calendar-days__d2, .la-calendar-days .la-calendar-days__d3, .la-calendar-days .la-calendar-days__d4, .la-calendar-days .la-calendar-days__d5, .la-calendar-days .la-calendar-days__d6 { animation: none !important; } }
`

export function CalendarDaysIcon({ size = 24, animate, className, ...props }: CalendarDaysIconProps) {
  const maskId = `la-calendar-days-page-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-calendar-days${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <defs>
        {/* the page between the header line and the bottom edge: days leave and arrive behind those lines */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="10" width="24" height="10" fill="#fff" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path className="la-calendar-days__d1" d="M8 13h.01" />
        <path className="la-calendar-days__d2" d="M12 13h.01" />
        <path className="la-calendar-days__d3" d="M16 13h.01" />
        <path className="la-calendar-days__d4" d="M8 17h.01" />
        <path className="la-calendar-days__d5" d="M12 17h.01" />
        <path className="la-calendar-days__d6" d="M16 17h.01" />
      </g>
    </svg>
  )
}

export default CalendarDaysIcon
