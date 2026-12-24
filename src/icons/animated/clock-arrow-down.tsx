import { type SVGProps, useId } from 'react'

export interface ClockArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time travel: the arrow winds up and jabs down, and that sends the clock back through the night: the hands whirl
// backward, the long one twice while the short one goes once, and the dark is driven across the dial the way the
// arrow points, the hands white in it, until it is gone and they brake back onto the time shown. Lucide draws both
// hands as one path, so two stand-ins do the turning.
const css = `
.la-clock-arrow-down .la-clock-arrow-down__fx-minute, .la-clock-arrow-down .la-clock-arrow-down__fx-hour, .la-clock-arrow-down .la-clock-arrow-down__min, .la-clock-arrow-down .la-clock-arrow-down__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-arrow-down .la-clock-arrow-down__fx-minute, .la-clock-arrow-down .la-clock-arrow-down__fx-hour { opacity: 0; }
.la-clock-arrow-down .la-clock-arrow-down__fx-minute, .la-clock-arrow-down .la-clock-arrow-down__fx-hour, .la-clock-arrow-down .la-clock-arrow-down__fx-night { opacity: 0; }
.la-clock-arrow-down:hover .la-clock-arrow-down__hands, .la-clock-arrow-down.la-on .la-clock-arrow-down__hands { animation: la-clock-arrow-down-hands-hide 1.35s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__fx-minute, .la-clock-arrow-down.la-on .la-clock-arrow-down__fx-minute { animation: la-clock-arrow-down-minute-show 1.35s both, la-clock-arrow-down-minute 1.35s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__fx-hour, .la-clock-arrow-down.la-on .la-clock-arrow-down__fx-hour { animation: la-clock-arrow-down-minute-show 1.35s both, la-clock-arrow-down-hour 1.35s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__fx-night, .la-clock-arrow-down.la-on .la-clock-arrow-down__fx-night { animation: la-clock-arrow-down-minute-show 1.35s both, la-clock-arrow-down-night 1.35s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__min, .la-clock-arrow-down.la-on .la-clock-arrow-down__min { animation: la-clock-arrow-down-minute 1.35s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__hr, .la-clock-arrow-down.la-on .la-clock-arrow-down__hr { animation: la-clock-arrow-down-hour 1.35s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__night, .la-clock-arrow-down.la-on .la-clock-arrow-down__night { animation: la-clock-arrow-down-night 1.35s both; }
.la-clock-arrow-down:hover .la-clock-arrow-down__arrow, .la-clock-arrow-down.la-on .la-clock-arrow-down__arrow { animation: la-clock-arrow-down-push 1.35s both; }
@keyframes la-clock-arrow-down-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 1; }
}
@keyframes la-clock-arrow-down-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 0; }
}
@keyframes la-clock-arrow-down-minute {
  0% { transform: none; animation-timing-function: linear; }
  16.3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.89% { transform: rotate(-720deg); animation-timing-function: steps(1, end); }
  88.96%, 100% { transform: none; }
}
@keyframes la-clock-arrow-down-hour {
  0% { transform: none; animation-timing-function: linear; }
  16.3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.89% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  88.96%, 100% { transform: none; }
}
@keyframes la-clock-arrow-down-night {
  0% { transform: translate(0px, -23.5px); animation-timing-function: linear; }
  30.81% { transform: translate(0px, -23.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  48.24% { transform: none; animation-timing-function: linear; }
  61.3% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  79.45% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  88.89%, 100% { transform: none; }
}
@keyframes la-clock-arrow-down-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.11% { transform: translate(0px, -0.9px); animation-timing-function: linear; }
  14.07% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26% { transform: translate(0px, 1.2px); animation-timing-function: linear; }
  21.48% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.11%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-arrow-down .la-clock-arrow-down__hands, .la-clock-arrow-down .la-clock-arrow-down__fx-minute, .la-clock-arrow-down .la-clock-arrow-down__fx-hour, .la-clock-arrow-down .la-clock-arrow-down__fx-night, .la-clock-arrow-down .la-clock-arrow-down__min, .la-clock-arrow-down .la-clock-arrow-down__hr, .la-clock-arrow-down .la-clock-arrow-down__night, .la-clock-arrow-down .la-clock-arrow-down__arrow { animation: none !important; } }
`

export function ClockArrowDownIcon({ size = 24, animate, className, ...props }: ClockArrowDownIconProps) {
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
      className={`la-clock-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-arrow-down-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock-arrow-down__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-clock-arrow-down__arrow">
            <g stroke="#000" strokeWidth={5}>
              <path d="m18 21-3-3" />
              <path d="m21 18-3 3v-6" />
            </g>
          </g>
        </mask>
        <mask id={`la-clock-arrow-down-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock-arrow-down__hr" stroke="#000" d="M12 12l2.422 1.211" />
          <path className="la-clock-arrow-down__min" stroke="#000" d="M12 6v6" />
          <g className="la-clock-arrow-down__arrow">
            <g stroke="#000" strokeWidth={5}>
              <path d="m18 21-3-3" />
              <path d="m21 18-3 3v-6" />
            </g>
          </g>
        </mask>
      </defs>
      <path d="M21.83 13.849a10 10 0 1 0-8.565 8.073" />
      <g className="la-clock-arrow-down__arrow">
        <path d="m18 21-3-3" />
        <path d="m21 18-3 3v-6" />
      </g>
      <path className="la-clock-arrow-down__hands" d="M12 6v6l2.422 1.211" />
      <g mask={`url(#la-clock-arrow-down-day-${uid})`}>
        <path className="la-clock-arrow-down__fx-hour" d="M12 12l2.422 1.211" />
        <path className="la-clock-arrow-down__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-arrow-down-dark-${uid})`}>
        <path className="la-clock-arrow-down__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
    </svg>
  )
}

export default ClockArrowDownIcon
