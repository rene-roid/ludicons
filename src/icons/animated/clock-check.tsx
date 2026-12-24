import { type SVGProps, useId } from 'react'

export interface ClockCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the hands race round, the long one twice while the short one goes once, and a whole night passes over
// the dial, falling from above, the hands turning white in the dark, and sinking away again as they brake back onto
// the time shown, and the moment they land the tick, drawn back like a pen, is flicked out: on time. Lucide draws
// both hands as one path, so two stand-ins do the turning.
const css = `
.la-clock-check .la-clock-check__fx-minute, .la-clock-check .la-clock-check__fx-hour, .la-clock-check .la-clock-check__min, .la-clock-check .la-clock-check__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-check .la-clock-check__fx-minute, .la-clock-check .la-clock-check__fx-hour { opacity: 0; }
.la-clock-check .la-clock-check__fx-minute, .la-clock-check .la-clock-check__fx-hour, .la-clock-check .la-clock-check__fx-night { opacity: 0; }
.la-clock-check .la-clock-check__tick { transform-box: view-box; transform-origin: 18px 21px; }
.la-clock-check:hover .la-clock-check__hands, .la-clock-check.la-on .la-clock-check__hands { animation: la-clock-check-hands-hide 1.4s both; }
.la-clock-check:hover .la-clock-check__fx-minute, .la-clock-check.la-on .la-clock-check__fx-minute { animation: la-clock-check-minute-show 1.4s both, la-clock-check-minute 1.4s both; }
.la-clock-check:hover .la-clock-check__fx-hour, .la-clock-check.la-on .la-clock-check__fx-hour { animation: la-clock-check-minute-show 1.4s both, la-clock-check-hour 1.4s both; }
.la-clock-check:hover .la-clock-check__fx-night, .la-clock-check.la-on .la-clock-check__fx-night { animation: la-clock-check-minute-show 1.4s both, la-clock-check-night 1.4s both; }
.la-clock-check:hover .la-clock-check__min, .la-clock-check.la-on .la-clock-check__min { animation: la-clock-check-minute 1.4s both; }
.la-clock-check:hover .la-clock-check__hr, .la-clock-check.la-on .la-clock-check__hr { animation: la-clock-check-hour 1.4s both; }
.la-clock-check:hover .la-clock-check__night, .la-clock-check.la-on .la-clock-check__night { animation: la-clock-check-night 1.4s both; }
.la-clock-check:hover .la-clock-check__tick, .la-clock-check.la-on .la-clock-check__tick { animation: la-clock-check-tick 1.4s both; }
.la-clock-check:hover .la-clock-check__mark, .la-clock-check.la-on .la-clock-check__mark { animation: la-clock-check-flick 1.4s both; }
@keyframes la-clock-check-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  72.14%, 100% { opacity: 1; }
}
@keyframes la-clock-check-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  72.14%, 100% { opacity: 0; }
}
@keyframes la-clock-check-minute {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72.14% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  72.21%, 100% { transform: none; }
}
@keyframes la-clock-check-hour {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72.14% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  72.21%, 100% { transform: none; }
}
@keyframes la-clock-check-night {
  0% { transform: translate(0px, -23.5px); animation-timing-function: linear; }
  14.43% { transform: translate(0px, -23.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  31.74% { transform: none; animation-timing-function: linear; }
  44.73% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  62.76% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  72.14%, 100% { transform: none; }
}
@keyframes la-clock-check-tick {
  0% { transform: none; animation-timing-function: linear; }
  54.29% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: translate(-0.3px, 1.1px) rotate(6deg); animation-timing-function: linear; }
  72.14% { transform: translate(-0.3px, 1.1px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: translate(0.7px, -1.3px) rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-clock-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  54.29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.42; animation-timing-function: linear; }
  72.14% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.29%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-check .la-clock-check__hands, .la-clock-check .la-clock-check__fx-minute, .la-clock-check .la-clock-check__fx-hour, .la-clock-check .la-clock-check__fx-night, .la-clock-check .la-clock-check__min, .la-clock-check .la-clock-check__hr, .la-clock-check .la-clock-check__night, .la-clock-check .la-clock-check__tick, .la-clock-check .la-clock-check__mark { animation: none !important; } }
`

export function ClockCheckIcon({ size = 24, animate, className, ...props }: ClockCheckIconProps) {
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
      className={`la-clock-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-check-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock-check__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000" strokeWidth={5}>
            <path d="m16 19 2 2 4-4" />
          </g>
        </mask>
        <mask id={`la-clock-check-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock-check__hr" stroke="#000" d="M12 12l4 2" />
          <path className="la-clock-check__min" stroke="#000" d="M12 6v6" />
          <g stroke="#000" strokeWidth={5}>
            <path d="m16 19 2 2 4-4" />
          </g>
        </mask>
      </defs>
      <path d="M21.95 13a10 10 0 1 0-8.685 8.92" />
      <g className="la-clock-check__tick">
        <path className="la-clock-check__mark" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
      <path className="la-clock-check__hands" d="M12 6v6l4 2" />
      <g mask={`url(#la-clock-check-day-${uid})`}>
        <path className="la-clock-check__fx-hour" d="M12 12l4 2" />
        <path className="la-clock-check__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-check-dark-${uid})`}>
        <path className="la-clock-check__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
    </svg>
  )
}

export default ClockCheckIcon
