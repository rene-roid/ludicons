import type { SVGProps } from 'react'

export interface ClockExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Overdue: clock's time-lapse races the hours by, the long hand twice round while the short hand goes round once on
// the same easing, and as they brake onto the time the exclamation mark crouches down hard toward its dot, springs
// back up to attention the moment they land and stamps down, knocking its dot a hop. The stem scales about its
// bottom end; it only rises .4u past its place, because its top sits under the end of the ring.
// Lucide draws both hands as one path, so it is hidden while two __fx stand-ins do the turning.
const css = `
.la-clock-exclamation-point .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point .la-clock-exclamation-point__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__hands, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__hands { animation: la-clock-exclamation-point-hide 1.4s steps(1, end) both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-minute { animation: la-clock-exclamation-point-minute 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-hour { animation: la-clock-exclamation-point-hour 1.4s both; }
@keyframes la-clock-exclamation-point-hide {
  0% { opacity: 0; }
  72%, 100% { opacity: 1; }
}
@keyframes la-clock-exclamation-point-minute {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72% { opacity: 1; transform: rotate(720deg); }
  72.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-exclamation-point-hour {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72% { opacity: 1; transform: rotate(360deg); }
  72.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
.la-clock-exclamation-point .la-clock-exclamation-point__stem { transform-box: view-box; transform-origin: 20px 17px; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__stem, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__stem { animation: la-clock-exclamation-point-alert 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__dot, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__dot { animation: la-clock-exclamation-point-knock 1.4s both; }
@keyframes la-clock-exclamation-point-alert {
  0%, 50% { transform: none; animation-timing-function: ease-in-out; }
  68%, 71% { transform: scaleY(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77%, 79% { transform: scaleY(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { transform: translateY(.6px) scaleY(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clock-exclamation-point-knock {
  0%, 83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-exclamation-point .la-clock-exclamation-point__hands, .la-clock-exclamation-point .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point .la-clock-exclamation-point__stem, .la-clock-exclamation-point .la-clock-exclamation-point__dot { animation: none !important; } }
`

export function ClockExclamationPointIcon({ size = 24, animate, className, ...props }: ClockExclamationPointIconProps) {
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
      className={`la-clock-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21.25 8.2A10 10 0 1 0 16 21.16" />
      <path className="la-clock-exclamation-point__stem" d="M20 12v5" />
      <path className="la-clock-exclamation-point__dot" d="M20 21h.01" />
      <path className="la-clock-exclamation-point__hands" d="M12 6v6l4 2" />
      <path className="la-clock-exclamation-point__fx-hour" d="M12 12l4 2" />
      <path className="la-clock-exclamation-point__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default ClockExclamationPointIcon
