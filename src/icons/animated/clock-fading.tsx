import { type SVGProps, useId } from 'react'

export interface ClockFadingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the hands race round, the long one twice while the short one goes once, and a whole night passes over
// the dial, falling from above, the hands turning white in the dark, and sinking away again as they brake back onto
// the time shown. Lucide draws both hands as one path, so two stand-ins do the turning.
const css = `
.la-clock-fading .la-clock-fading__fx-minute, .la-clock-fading .la-clock-fading__fx-hour, .la-clock-fading .la-clock-fading__min, .la-clock-fading .la-clock-fading__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-fading .la-clock-fading__fx-minute, .la-clock-fading .la-clock-fading__fx-hour { opacity: 0; }
.la-clock-fading .la-clock-fading__fx-minute, .la-clock-fading .la-clock-fading__fx-hour, .la-clock-fading .la-clock-fading__fx-night { opacity: 0; }
.la-clock-fading:hover .la-clock-fading__hands, .la-clock-fading.la-on .la-clock-fading__hands { animation: la-clock-fading-hands-hide 1.2s both; }
.la-clock-fading:hover .la-clock-fading__fx-minute, .la-clock-fading.la-on .la-clock-fading__fx-minute { animation: la-clock-fading-minute-show 1.2s both, la-clock-fading-minute 1.2s both; }
.la-clock-fading:hover .la-clock-fading__fx-hour, .la-clock-fading.la-on .la-clock-fading__fx-hour { animation: la-clock-fading-minute-show 1.2s both, la-clock-fading-hour 1.2s both; }
.la-clock-fading:hover .la-clock-fading__fx-night, .la-clock-fading.la-on .la-clock-fading__fx-night { animation: la-clock-fading-minute-show 1.2s both, la-clock-fading-night 1.2s both; }
.la-clock-fading:hover .la-clock-fading__min, .la-clock-fading.la-on .la-clock-fading__min { animation: la-clock-fading-minute 1.2s both; }
.la-clock-fading:hover .la-clock-fading__hr, .la-clock-fading.la-on .la-clock-fading__hr { animation: la-clock-fading-hour 1.2s both; }
.la-clock-fading:hover .la-clock-fading__night, .la-clock-fading.la-on .la-clock-fading__night { animation: la-clock-fading-night 1.2s both; }
@keyframes la-clock-fading-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 1; }
}
@keyframes la-clock-fading-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  88.33%, 100% { opacity: 0; }
}
@keyframes la-clock-fading-minute {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.33% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  88.42%, 100% { transform: none; }
}
@keyframes la-clock-fading-hour {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.33% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  88.42%, 100% { transform: none; }
}
@keyframes la-clock-fading-night {
  0% { transform: translate(0px, -23.5px); animation-timing-function: linear; }
  17.67% { transform: translate(0px, -23.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  38.87% { transform: none; animation-timing-function: linear; }
  54.77% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  76.85% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  88.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-fading .la-clock-fading__hands, .la-clock-fading .la-clock-fading__fx-minute, .la-clock-fading .la-clock-fading__fx-hour, .la-clock-fading .la-clock-fading__fx-night, .la-clock-fading .la-clock-fading__min, .la-clock-fading .la-clock-fading__hr, .la-clock-fading .la-clock-fading__night { animation: none !important; } }
`

export function ClockFadingIcon({ size = 24, animate, className, ...props }: ClockFadingIconProps) {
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
      className={`la-clock-fading${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-fading-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock-fading__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
        <mask id={`la-clock-fading-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock-fading__hr" stroke="#000" d="M12 12l4 2" />
          <path className="la-clock-fading__min" stroke="#000" d="M12 6v6" />
        </mask>
      </defs>
      <path d="M12 2a10 10 0 0 1 7.38 16.75" />
      <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
      <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
      <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
      <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      <path className="la-clock-fading__hands" d="M12 6v6l4 2" />
      <g mask={`url(#la-clock-fading-day-${uid})`}>
        <path className="la-clock-fading__fx-hour" d="M12 12l4 2" />
        <path className="la-clock-fading__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-fading-dark-${uid})`}>
        <path className="la-clock-fading__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
    </svg>
  )
}

export default ClockFadingIcon
