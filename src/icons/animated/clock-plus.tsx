import { type SVGProps, useId } from 'react'

export interface ClockPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day more: the plus is pressed small like a button, and as it springs back out the clock runs on: he hands race
// round, the long one twice while the short one goes once, and a whole night passes over the dial, falling from
// above, the hands turning white in the dark, and sinking away again as they brake back onto the time shown. Lucide
// draws both hands as one path, so two stand-ins do the turning.
const css = `
.la-clock-plus .la-clock-plus__fx-minute, .la-clock-plus .la-clock-plus__fx-hour, .la-clock-plus .la-clock-plus__min, .la-clock-plus .la-clock-plus__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-plus .la-clock-plus__fx-minute, .la-clock-plus .la-clock-plus__fx-hour { opacity: 0; }
.la-clock-plus .la-clock-plus__fx-minute, .la-clock-plus .la-clock-plus__fx-hour, .la-clock-plus .la-clock-plus__fx-night { opacity: 0; }
.la-clock-plus:hover .la-clock-plus__hands, .la-clock-plus.la-on .la-clock-plus__hands { animation: la-clock-plus-hands-hide 1.35s both; }
.la-clock-plus:hover .la-clock-plus__fx-minute, .la-clock-plus.la-on .la-clock-plus__fx-minute { animation: la-clock-plus-minute-show 1.35s both, la-clock-plus-minute 1.35s both; }
.la-clock-plus:hover .la-clock-plus__fx-hour, .la-clock-plus.la-on .la-clock-plus__fx-hour { animation: la-clock-plus-minute-show 1.35s both, la-clock-plus-hour 1.35s both; }
.la-clock-plus:hover .la-clock-plus__fx-night, .la-clock-plus.la-on .la-clock-plus__fx-night { animation: la-clock-plus-minute-show 1.35s both, la-clock-plus-night 1.35s both; }
.la-clock-plus:hover .la-clock-plus__min, .la-clock-plus.la-on .la-clock-plus__min { animation: la-clock-plus-minute 1.35s both; }
.la-clock-plus:hover .la-clock-plus__hr, .la-clock-plus.la-on .la-clock-plus__hr { animation: la-clock-plus-hour 1.35s both; }
.la-clock-plus:hover .la-clock-plus__night, .la-clock-plus.la-on .la-clock-plus__night { animation: la-clock-plus-night 1.35s both; }
.la-clock-plus:hover .la-clock-plus__across, .la-clock-plus.la-on .la-clock-plus__across { animation: la-clock-plus-tap 1.35s both; }
.la-clock-plus:hover .la-clock-plus__upright, .la-clock-plus.la-on .la-clock-plus__upright { animation: la-clock-plus-tap 1.35s both; }
@keyframes la-clock-plus-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 1; }
}
@keyframes la-clock-plus-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  88.89%, 100% { opacity: 0; }
}
@keyframes la-clock-plus-minute {
  0% { transform: none; animation-timing-function: linear; }
  16.3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.89% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  88.96%, 100% { transform: none; }
}
@keyframes la-clock-plus-hour {
  0% { transform: none; animation-timing-function: linear; }
  16.3% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88.89% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  88.96%, 100% { transform: none; }
}
@keyframes la-clock-plus-night {
  0% { transform: translate(0px, -23.5px); animation-timing-function: linear; }
  30.81% { transform: translate(0px, -23.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  48.24% { transform: none; animation-timing-function: linear; }
  61.3% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  79.45% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  88.89%, 100% { transform: none; }
}
@keyframes la-clock-plus-tap {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.11% { stroke-dasharray: 0.62 2; stroke-dashoffset: -0.19; animation-timing-function: linear; }
  17.04% { stroke-dasharray: 0.62 2; stroke-dashoffset: -0.19; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.7%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-plus .la-clock-plus__hands, .la-clock-plus .la-clock-plus__fx-minute, .la-clock-plus .la-clock-plus__fx-hour, .la-clock-plus .la-clock-plus__fx-night, .la-clock-plus .la-clock-plus__min, .la-clock-plus .la-clock-plus__hr, .la-clock-plus .la-clock-plus__night, .la-clock-plus .la-clock-plus__across, .la-clock-plus .la-clock-plus__upright { animation: none !important; } }
`

export function ClockPlusIcon({ size = 24, animate, className, ...props }: ClockPlusIconProps) {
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
      className={`la-clock-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-plus-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock-plus__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000" strokeWidth={5}>
            <path d="M16 19h6" />
            <path d="M19 16v6" />
          </g>
        </mask>
        <mask id={`la-clock-plus-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock-plus__hr" stroke="#000" d="M12 12l3.644 1.822" />
          <path className="la-clock-plus__min" stroke="#000" d="M12 6v6" />
          <g stroke="#000" strokeWidth={5}>
            <path d="M16 19h6" />
            <path d="M19 16v6" />
          </g>
        </mask>
      </defs>
      <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
      <path className="la-clock-plus__across" pathLength={1} d="M16 19h6" />
      <path className="la-clock-plus__upright" pathLength={1} d="M19 16v6" />
      <path className="la-clock-plus__hands" d="M12 6v6l3.644 1.822" />
      <g mask={`url(#la-clock-plus-day-${uid})`}>
        <path className="la-clock-plus__fx-hour" d="M12 12l3.644 1.822" />
        <path className="la-clock-plus__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-plus-dark-${uid})`}>
        <path className="la-clock-plus__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
    </svg>
  )
}

export default ClockPlusIcon
