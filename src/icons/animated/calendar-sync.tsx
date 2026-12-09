import type { SVGProps } from 'react'

export interface CalendarSyncIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Syncing: the two round arrows wind back against their direction, then spin a whole turn the way
// they point, drawn in a little while they whirl so their heads stay in the frame, and brake into place.
const css = `
.la-calendar-sync__arrows { transform-box: view-box; transform-origin: 16px 16px; }
.la-calendar-sync:hover .la-calendar-sync__arrows, .la-calendar-sync.la-on .la-calendar-sync__arrows { animation: la-calendar-sync-spin 1s both; }
@keyframes la-calendar-sync-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: rotate(25deg) scale(.9); animation-timing-function: cubic-bezier(.5, 0, .85, .85); }
  30% { transform: rotate(-80deg) scale(.82); animation-timing-function: linear; }
  56% { transform: rotate(-290deg) scale(.82); animation-timing-function: cubic-bezier(.25, .5, .6, .9); }
  70% { transform: rotate(-345deg) scale(.93); animation-timing-function: cubic-bezier(.3, .2, .4, 1); }
  80% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  81%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-sync .la-calendar-sync__arrows { animation: none !important; } }
`

export function CalendarSyncIcon({ size = 24, animate, className, ...props }: CalendarSyncIconProps) {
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
      className={`la-calendar-sync${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 2v3" />
      <path d="M21 8.517V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.517" />
      <path d="M3 9h4" />
      <path d="M8 2v3" />
      <g className="la-calendar-sync__arrows">
        <path d="M11 10v4h4" />
        <path d="m11 14 1.535-1.605a5 5 0 0 1 8 1.5" />
        <path d="m21 18-1.535 1.605a5 5 0 0 1-8-1.5" />
        <path d="M21 22v-4h-4" />
      </g>
    </svg>
  )
}

export default CalendarSyncIcon
