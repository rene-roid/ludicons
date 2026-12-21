import type { SVGProps } from 'react'

export interface ClockCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On time, done: clock's time-lapse runs first, the long hand twice round while the short hand goes round once on
// the same easing; as the hands brake onto the time the tick is pressed down like a pen, its long stroke pulled back
// into the corner, and the moment they land it is flicked out fast, kicking up and to the right, and eases back.
// The path starts at the short stroke, so a positive dash offset pulls the long stroke back toward the corner.
// Lucide draws both hands as one path, so it is hidden while two __fx stand-ins do the turning.
const css = `
.la-clock-check .la-clock-check__fx-minute, .la-clock-check .la-clock-check__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-check:hover .la-clock-check__hands, .la-clock-check.la-on .la-clock-check__hands { animation: la-clock-check-hide 1.4s steps(1, end) both; }
.la-clock-check:hover .la-clock-check__fx-minute, .la-clock-check.la-on .la-clock-check__fx-minute { animation: la-clock-check-minute 1.4s both; }
.la-clock-check:hover .la-clock-check__fx-hour, .la-clock-check.la-on .la-clock-check__fx-hour { animation: la-clock-check-hour 1.4s both; }
@keyframes la-clock-check-hide {
  0% { opacity: 0; }
  72%, 100% { opacity: 1; }
}
@keyframes la-clock-check-minute {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72% { opacity: 1; transform: rotate(720deg); }
  72.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-check-hour {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72% { opacity: 1; transform: rotate(360deg); }
  72.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
.la-clock-check .la-clock-check__tick { transform-box: view-box; transform-origin: 18px 21px; }
.la-clock-check:hover .la-clock-check__tick, .la-clock-check.la-on .la-clock-check__tick { animation: la-clock-check-tick 1.4s both; }
.la-clock-check:hover .la-clock-check__mark, .la-clock-check.la-on .la-clock-check__mark { animation: la-clock-check-flick 1.4s both; }
@keyframes la-clock-check-tick {
  0%, 56% { transform: none; animation-timing-function: ease-in-out; }
  70%, 72% { transform: translate(-.3px, 1.1px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  97%, 100% { transform: none; }
}
@keyframes la-clock-check-flick {
  0%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  70%, 72% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-check .la-clock-check__hands, .la-clock-check .la-clock-check__fx-minute, .la-clock-check .la-clock-check__fx-hour, .la-clock-check .la-clock-check__tick, .la-clock-check .la-clock-check__mark { animation: none !important; } }
`

export function ClockCheckIcon({ size = 24, animate, className, ...props }: ClockCheckIconProps) {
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
      className={`la-clock-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21.95 13a10 10 0 1 0-8.685 8.92" />
      <g className="la-clock-check__tick">
        <path className="la-clock-check__mark" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
      <path className="la-clock-check__hands" d="M12 6v6l4 2" />
      <path className="la-clock-check__fx-hour" d="M12 12l4 2" />
      <path className="la-clock-check__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default ClockCheckIcon
