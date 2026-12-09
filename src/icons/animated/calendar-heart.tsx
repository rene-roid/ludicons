import type { SVGProps } from 'react'

export interface CalendarHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A date to remember: the heart tucked into the page's corner beats twice, lub-dub, swelling into the
// open corner of the page each time.
const css = `
.la-calendar-heart__heart { transform-box: view-box; transform-origin: 22px 19.5px; }
.la-calendar-heart:hover .la-calendar-heart__heart, .la-calendar-heart.la-on .la-calendar-heart__heart { animation: la-calendar-heart-beat 1s both; }
@keyframes la-calendar-heart-beat {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scale(.88, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { transform: scale(1.25); animation-timing-function: ease-in-out; }
  46% { transform: scale(.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: scale(1.16); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-heart .la-calendar-heart__heart { animation: none !important; } }
`

export function CalendarHeartIcon({ size = 24, animate, className, ...props }: CalendarHeartIconProps) {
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
      className={`la-calendar-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125" />
      <path className="la-calendar-heart__heart" d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      <path d="M16 2v3" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
    </svg>
  )
}

export default CalendarHeartIcon
