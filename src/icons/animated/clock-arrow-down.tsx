import type { SVGProps } from 'react'

export interface ClockArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow is the control and the clock answers it: the arrow is drawn back 1.8u and jabbed down the way it points,
// 1.8u past its place, and the jab sets the clock going: time is turned back: the hands whirl backward, the long hand twice round while the short
// hand goes round once (clock's time-lapse, the same easing, so they stay geared 2:1), braking back onto the time
// shown. Lucide draws both hands as one path, so it is hidden while two __fx stand-ins do the turning. The arrow is
// back home before the long hand first sweeps past its corner.
const css = `
.la-clock-arrow-down .la-clock-arrow-down__fx-minute, .la-clock-arrow-down .la-clock-arrow-down__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-arrow-down:hover .la-clock-arrow-down__hands, .la-clock-arrow-down.la-on .la-clock-arrow-down__hands { animation: la-clock-arrow-down-hide 1.45s steps(1, end) both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__fx-minute, .la-clock-arrow-down.la-on .la-clock-arrow-down__fx-minute { animation: la-clock-arrow-down-minute 1.45s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__fx-hour, .la-clock-arrow-down.la-on .la-clock-arrow-down__fx-hour { animation: la-clock-arrow-down-hour 1.45s both; }
@keyframes la-clock-arrow-down-hide {
  0% { opacity: 0; }
  85%, 100% { opacity: 1; }
}
@keyframes la-clock-arrow-down-minute {
  0%, 15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  85% { opacity: 1; transform: rotate(-720deg); }
  85.1%, 100% { opacity: 0; transform: rotate(-720deg); }
}
@keyframes la-clock-arrow-down-hour {
  0%, 15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  85% { opacity: 1; transform: rotate(-360deg); }
  85.1%, 100% { opacity: 0; transform: rotate(-360deg); }
}
.la-clock-arrow-down:hover .la-clock-arrow-down__arrow, .la-clock-arrow-down.la-on .la-clock-arrow-down__arrow { animation: la-clock-arrow-down-jab 1.45s both; }
@keyframes la-clock-arrow-down-jab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translate(-0px, -1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 20% { transform: translate(0px, 1.8px); animation-timing-function: ease-in-out; }
  36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-arrow-down .la-clock-arrow-down__hands, .la-clock-arrow-down .la-clock-arrow-down__fx-minute, .la-clock-arrow-down .la-clock-arrow-down__fx-hour, .la-clock-arrow-down .la-clock-arrow-down__arrow { animation: none !important; } }
`

export function ClockArrowDownIcon({ size = 24, animate, className, ...props }: ClockArrowDownIconProps) {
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
      className={`la-clock-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21.83 13.849a10 10 0 1 0-8.565 8.073" />
      <g className="la-clock-arrow-down__arrow">
        <path d="m18 21-3-3" />
        <path d="m21 18-3 3v-6" />
      </g>
      <path className="la-clock-arrow-down__hands" d="M12 6v6l2.422 1.211" />
      <path className="la-clock-arrow-down__fx-hour" d="M12 12l2.422 1.211" />
      <path className="la-clock-arrow-down__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default ClockArrowDownIcon
