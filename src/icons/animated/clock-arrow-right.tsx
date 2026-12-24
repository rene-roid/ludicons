import { type SVGProps, useId } from 'react'

export interface ClockArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time travel: the arrow winds up and jabs right, and that sends the clock forward through the night: the hands
// whirl on, the long one twice while the short one goes once, and the dark is driven across the dial the way the
// arrow points, the hands white in it, until it is gone and they brake back onto the time shown. Lucide draws both
// hands as one path, so two stand-ins do the turning.
const css = `
.la-clock-arrow-right .la-clock-arrow-right__fx-minute, .la-clock-arrow-right .la-clock-arrow-right__fx-hour, .la-clock-arrow-right .la-clock-arrow-right__min, .la-clock-arrow-right .la-clock-arrow-right__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-arrow-right .la-clock-arrow-right__fx-minute, .la-clock-arrow-right .la-clock-arrow-right__fx-hour { opacity: 0; }
.la-clock-arrow-right .la-clock-arrow-right__fx-minute, .la-clock-arrow-right .la-clock-arrow-right__fx-hour, .la-clock-arrow-right .la-clock-arrow-right__fx-night { opacity: 0; }
.la-clock-arrow-right:hover .la-clock-arrow-right__hands, .la-clock-arrow-right.la-on .la-clock-arrow-right__hands { animation: la-clock-arrow-right-hands-hide 1.35s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-minute, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-minute { animation: la-clock-arrow-right-minute-show 1.35s both, la-clock-arrow-right-minute 1.35s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-hour, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-hour { animation: la-clock-arrow-right-minute-show 1.35s both, la-clock-arrow-right-hour 1.35s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-night, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-night { animation: la-clock-arrow-right-minute-show 1.35s both, la-clock-arrow-right-night 1.35s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__min, .la-clock-arrow-right.la-on .la-clock-arrow-right__min { animation: la-clock-arrow-right-minute 1.35s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__hr, .la-clock-arrow-right.la-on .la-clock-arrow-right__hr { animation: la-clock-arrow-right-hour 1.35s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__night, .la-clock-arrow-right.la-on .la-clock-arrow-right__night { animation: la-clock-arrow-right-night 1.35s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__arrow, .la-clock-arrow-right.la-on .la-clock-arrow-right__arrow { animation: la-clock-arrow-right-push 1.35s both; }
@keyframes la-clock-arrow-right-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 1; }
}
@keyframes la-clock-arrow-right-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 0; }
}
@keyframes la-clock-arrow-right-minute {
  0% { transform: none; animation-timing-function: linear; }
  16.3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.89% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  88.96%, 100% { transform: none; }
}
@keyframes la-clock-arrow-right-hour {
  0% { transform: none; animation-timing-function: linear; }
  16.3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.89% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  88.96%, 100% { transform: none; }
}
@keyframes la-clock-arrow-right-night {
  0% { transform: translate(-23.5px, 0px); animation-timing-function: linear; }
  30.81% { transform: translate(-23.5px, 0px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  48.24% { transform: none; animation-timing-function: linear; }
  61.3% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  79.45% { transform: translate(23.5px, 0px); animation-timing-function: steps(1, end); }
  88.89%, 100% { transform: none; }
}
@keyframes la-clock-arrow-right-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.11% { transform: translate(-0.9px, 0px); animation-timing-function: linear; }
  14.07% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26% { transform: translate(1.2px, 0px); animation-timing-function: linear; }
  21.48% { transform: translate(1.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.11%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-arrow-right .la-clock-arrow-right__hands, .la-clock-arrow-right .la-clock-arrow-right__fx-minute, .la-clock-arrow-right .la-clock-arrow-right__fx-hour, .la-clock-arrow-right .la-clock-arrow-right__fx-night, .la-clock-arrow-right .la-clock-arrow-right__min, .la-clock-arrow-right .la-clock-arrow-right__hr, .la-clock-arrow-right .la-clock-arrow-right__night, .la-clock-arrow-right .la-clock-arrow-right__arrow { animation: none !important; } }
`

export function ClockArrowRightIcon({ size = 24, animate, className, ...props }: ClockArrowRightIconProps) {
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
      className={`la-clock-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-arrow-right-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock-arrow-right__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-clock-arrow-right__arrow">
            <g stroke="#000" strokeWidth={5}>
              <path d="m18 15 3 3-3 3" />
              <path d="M21 18h-6" />
            </g>
          </g>
        </mask>
        <mask id={`la-clock-arrow-right-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock-arrow-right__hr" stroke="#000" d="M12 12l2.422 1.211" />
          <path className="la-clock-arrow-right__min" stroke="#000" d="M12 6v6" />
          <g className="la-clock-arrow-right__arrow">
            <g stroke="#000" strokeWidth={5}>
              <path d="m18 15 3 3-3 3" />
              <path d="M21 18h-6" />
            </g>
          </g>
        </mask>
      </defs>
      <path d="M13.85 21.83a10 10 0 1 1 8.07-8.566" />
      <g className="la-clock-arrow-right__arrow">
        <path d="m18 15 3 3-3 3" />
        <path d="M21 18h-6" />
      </g>
      <path className="la-clock-arrow-right__hands" d="M12 6v6l2.422 1.211" />
      <g mask={`url(#la-clock-arrow-right-day-${uid})`}>
        <path className="la-clock-arrow-right__fx-hour" d="M12 12l2.422 1.211" />
        <path className="la-clock-arrow-right__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-arrow-right-dark-${uid})`}>
        <path className="la-clock-arrow-right__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
    </svg>
  )
}

export default ClockArrowRightIcon
