import type { SVGProps } from 'react'

export interface ClockFadingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time-lapse, clock's: the hands come apart, the long hand whirls round twice while the
// short hand goes round once (the same easing, so the long hand always turns exactly twice as far), and
// both brake to a stop back on the time shown. The faded face holds still: its trail points anticlockwise, so
// turning it would run against the hands. Lucide draws both hands as one path, so it is hidden while
// two __fx stand-ins (meeting with round caps at the hub, like the path's round join) do the turning.
const css = `
.la-clock-fading .la-clock-fading__fx-minute, .la-clock-fading .la-clock-fading__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-fading:hover .la-clock-fading__hands, .la-clock-fading.la-on .la-clock-fading__hands { animation: la-clock-fading-hide 1.2s steps(1, end) both; }
.la-clock-fading:hover .la-clock-fading__fx-minute, .la-clock-fading.la-on .la-clock-fading__fx-minute { animation: la-clock-fading-minute 1.2s both; }
.la-clock-fading:hover .la-clock-fading__fx-hour, .la-clock-fading.la-on .la-clock-fading__fx-hour { animation: la-clock-fading-hour 1.2s both; }
@keyframes la-clock-fading-hide {
  0% { opacity: 0; }
  85%, 100% { opacity: 1; }
}
@keyframes la-clock-fading-minute {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  85% { opacity: 1; transform: rotate(720deg); }
  85.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-fading-hour {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  85% { opacity: 1; transform: rotate(360deg); }
  85.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-clock-fading .la-clock-fading__hands, .la-clock-fading .la-clock-fading__fx-minute, .la-clock-fading .la-clock-fading__fx-hour { animation: none !important; } }
`

export function ClockFadingIcon({ size = 24, animate, className, ...props }: ClockFadingIconProps) {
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
      className={`la-clock-fading${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2a10 10 0 0 1 7.38 16.75" />
      <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
      <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
      <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
      <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      <path className="la-clock-fading__hands" d="M12 6v6l4 2" />
      <path className="la-clock-fading__fx-hour" d="M12 12l4 2" />
      <path className="la-clock-fading__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default ClockFadingIcon
