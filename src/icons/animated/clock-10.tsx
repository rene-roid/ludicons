import type { SVGProps } from 'react'

export interface Clock10IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time-lapse: the hands come apart, the long hand winds back a touch and whirls round twice while the
// short hand goes round once (the same easing, so the long hand always turns exactly twice as far), and
// both brake to a stop back on the time shown. Lucide draws both hands as one path, so it is hidden while
// two __fx stand-ins (meeting with round caps at the hub, like the path's round join) do the turning.
const css = `
.la-clock-10 .la-clock-10__fx-minute, .la-clock-10 .la-clock-10__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-10:hover .la-clock-10__hands, .la-clock-10.la-on .la-clock-10__hands { animation: la-clock-10-hide 1.25s steps(1, end) both; }
.la-clock-10:hover .la-clock-10__fx-minute, .la-clock-10.la-on .la-clock-10__fx-minute { animation: la-clock-10-minute 1.25s both; }
.la-clock-10:hover .la-clock-10__fx-hour, .la-clock-10.la-on .la-clock-10__fx-hour { animation: la-clock-10-hour 1.25s both; }
@keyframes la-clock-10-hide {
  0% { opacity: 0; }
  86%, 100% { opacity: 1; }
}
@keyframes la-clock-10-minute {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  15% { opacity: 1; transform: rotate(-14deg); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  86% { opacity: 1; transform: rotate(720deg); }
  86.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-10-hour {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  15% { opacity: 1; transform: rotate(-7deg); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  86% { opacity: 1; transform: rotate(360deg); }
  86.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-clock-10 .la-clock-10__hands, .la-clock-10 .la-clock-10__fx-minute, .la-clock-10 .la-clock-10__fx-hour { animation: none !important; } }
`

export function Clock10Icon({ size = 24, animate, className, ...props }: Clock10IconProps) {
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
      className={`la-clock-10${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-clock-10__hands" d="M12 6v6l-4-2" />
      <path className="la-clock-10__fx-hour" d="M12 12l-4-2" />
      <path className="la-clock-10__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default Clock10Icon
