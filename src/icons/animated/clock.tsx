import { type SVGProps, useId } from 'react'

export interface ClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the hands race round, the long one twice while the short one goes once, and a whole night passes over
// the dial, falling from above, the hands turning white in the dark, and sinking away again as they brake back onto
// the time shown. Lucide draws both hands as one path, so two stand-ins do the turning.
const css = `
.la-clock .la-clock__fx-minute, .la-clock .la-clock__fx-hour, .la-clock .la-clock__min, .la-clock .la-clock__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock .la-clock__fx-minute, .la-clock .la-clock__fx-hour { opacity: 0; }
.la-clock .la-clock__fx-minute, .la-clock .la-clock__fx-hour, .la-clock .la-clock__fx-night { opacity: 0; }
.la-clock:hover .la-clock__hands, .la-clock.la-on .la-clock__hands { animation: la-clock-hands-hide 1.2s both; }
.la-clock:hover .la-clock__fx-minute, .la-clock.la-on .la-clock__fx-minute { animation: la-clock-minute-show 1.2s both, la-clock-minute 1.2s both; }
.la-clock:hover .la-clock__fx-hour, .la-clock.la-on .la-clock__fx-hour { animation: la-clock-minute-show 1.2s both, la-clock-hour 1.2s both; }
.la-clock:hover .la-clock__fx-night, .la-clock.la-on .la-clock__fx-night { animation: la-clock-minute-show 1.2s both, la-clock-night 1.2s both; }
.la-clock:hover .la-clock__min, .la-clock.la-on .la-clock__min { animation: la-clock-minute 1.2s both; }
.la-clock:hover .la-clock__hr, .la-clock.la-on .la-clock__hr { animation: la-clock-hour 1.2s both; }
.la-clock:hover .la-clock__night, .la-clock.la-on .la-clock__night { animation: la-clock-night 1.2s both; }
@keyframes la-clock-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 1; }
}
@keyframes la-clock-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 0; }
}
@keyframes la-clock-minute {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.33% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  88.42%, 100% { transform: none; }
}
@keyframes la-clock-hour {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.33% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  88.42%, 100% { transform: none; }
}
@keyframes la-clock-night {
  0% { transform: translate(0px, -23.5px); animation-timing-function: linear; }
  17.67% { transform: translate(0px, -23.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  38.87% { transform: none; animation-timing-function: linear; }
  54.77% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  76.85% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  88.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock .la-clock__hands, .la-clock .la-clock__fx-minute, .la-clock .la-clock__fx-hour, .la-clock .la-clock__fx-night, .la-clock .la-clock__min, .la-clock .la-clock__hr, .la-clock .la-clock__night { animation: none !important; } }
`

export function ClockIcon({ size = 24, animate, className, ...props }: ClockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
        <mask id={`la-clock-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock__hr" stroke="#000" d="M12 12l4 2" />
          <path className="la-clock__min" stroke="#000" d="M12 6v6" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <path className="la-clock__hands" d="M12 6v6l4 2" />
      <g mask={`url(#la-clock-day-${uid})`}>
        <path className="la-clock__fx-hour" d="M12 12l4 2" />
        <path className="la-clock__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-dark-${uid})`}>
        <path className="la-clock__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
    </svg>
  )
}

export default ClockIcon
