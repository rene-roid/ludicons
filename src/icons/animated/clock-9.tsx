import type { SVGProps } from 'react'

export interface Clock9IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time-lapse: the hands come apart, the long hand whirls round twice while the
// short hand goes round once (the same easing, so the long hand always turns exactly twice as far), and
// both brake to a stop back on the time shown. Lucide draws both hands as one path, so it is hidden while
// two __fx stand-ins (meeting with round caps at the hub, like the path's round join) do the turning.
const css = `
.la-clock-9 .la-clock-9__fx-minute, .la-clock-9 .la-clock-9__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-9:hover .la-clock-9__hands, .la-clock-9.la-on .la-clock-9__hands { animation: la-clock-9-hide 1.2s steps(1, end) both; }
.la-clock-9:hover .la-clock-9__fx-minute, .la-clock-9.la-on .la-clock-9__fx-minute { animation: la-clock-9-minute 1.2s both; }
.la-clock-9:hover .la-clock-9__fx-hour, .la-clock-9.la-on .la-clock-9__fx-hour { animation: la-clock-9-hour 1.2s both; }
@keyframes la-clock-9-hide {
  0% { opacity: 0; }
  85%, 100% { opacity: 1; }
}
@keyframes la-clock-9-minute {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  85% { opacity: 1; transform: rotate(720deg); }
  85.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-9-hour {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  85% { opacity: 1; transform: rotate(360deg); }
  85.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-clock-9 .la-clock-9__hands, .la-clock-9 .la-clock-9__fx-minute, .la-clock-9 .la-clock-9__fx-hour { animation: none !important; } }
`

export function Clock9Icon({ size = 24, animate, className, ...props }: Clock9IconProps) {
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
      className={`la-clock-9${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-clock-9__hands" d="M12 6v6H8" />
      <path className="la-clock-9__fx-hour" d="M12 12H8" />
      <path className="la-clock-9__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default Clock9Icon
