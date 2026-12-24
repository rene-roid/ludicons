import { type SVGProps, useId } from 'react'

export interface RotateCwClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On to tomorrow: night rises in the lower half of the dial, the arrow winds up and races round clockwise, and
// takes day and night round with it, the hands flying forwards, white in the dark and black in the light; then
// night sinks away.
const css = `
.la-rotate-cw-clock .la-rotate-cw-clock__fx-hour, .la-rotate-cw-clock .la-rotate-cw-clock__fx-minute, .la-rotate-cw-clock .la-rotate-cw-clock__fx-night { opacity: 0; }
.la-rotate-cw-clock .la-rotate-cw-clock__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-clock .la-rotate-cw-clock__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-clock .la-rotate-cw-clock__fx-minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-clock .la-rotate-cw-clock__fx-hour { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-clock .la-rotate-cw-clock__minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-clock .la-rotate-cw-clock__hour { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__fit, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__fit { animation: la-rotate-cw-clock-fit 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__spin, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__spin { animation: la-rotate-cw-clock-spin 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__hands, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__hands { animation: la-rotate-cw-clock-hands 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__fx-minute, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__fx-minute { animation: la-rotate-cw-clock-fx-minute 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__fx-hour, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__fx-hour { animation: la-rotate-cw-clock-fx-hour 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__minute, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__minute { animation: la-rotate-cw-clock-minute 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__hour, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__hour { animation: la-rotate-cw-clock-hour 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__fx-night, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__fx-night { animation: la-rotate-cw-clock-night 1.2s both; }
.la-rotate-cw-clock:hover .la-rotate-cw-clock__dusk, .la-rotate-cw-clock.la-on .la-rotate-cw-clock__dusk { animation: la-rotate-cw-clock-dusk 1.2s both; }
@keyframes la-rotate-cw-clock-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 53.33% { transform: scale(.86); animation-timing-function: ease-in-out; }
  74.17%, 100% { transform: none; }
}
@keyframes la-rotate-cw-clock-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.33%, 100% { transform: none; }
}
@keyframes la-rotate-cw-clock-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  91.25%, 100% { opacity: 1; }
}
@keyframes la-rotate-cw-clock-fx-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18.33% { opacity: 1; transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  79.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-cw-clock-fx-hour {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18.33% { opacity: 1; transform: rotate(-15deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-cw-clock-minute {
  0%, 3.33% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  79.25%, 100% { transform: none; }
}
@keyframes la-rotate-cw-clock-hour {
  0%, 3.33% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.25%, 100% { transform: none; }
}
@keyframes la-rotate-cw-clock-night {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; animation-timing-function: steps(1, end); }
  91.25%, 100% { opacity: 0; }
}
@keyframes la-rotate-cw-clock-dusk {
  0%, 4.17% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 77.5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  91.25% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  91.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-cw-clock .la-rotate-cw-clock__fit, .la-rotate-cw-clock .la-rotate-cw-clock__spin, .la-rotate-cw-clock .la-rotate-cw-clock__hands, .la-rotate-cw-clock .la-rotate-cw-clock__fx-minute, .la-rotate-cw-clock .la-rotate-cw-clock__fx-hour, .la-rotate-cw-clock .la-rotate-cw-clock__minute, .la-rotate-cw-clock .la-rotate-cw-clock__hour, .la-rotate-cw-clock .la-rotate-cw-clock__fx-night, .la-rotate-cw-clock .la-rotate-cw-clock__dusk { animation: none !important; } }
`

export function RotateCwClockIcon({ size = 24, animate, className, ...props }: RotateCwClockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-rotate-cw-clock-day-${uid}`
  const nightId = `la-rotate-cw-clock-night-${uid}`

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
      className={`la-rotate-cw-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={dayId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-rotate-cw-clock__spin">
            <path className="la-rotate-cw-clock__dusk" fill="#000" stroke="none" d="M0 12h24v13H0z" />
          </g>
        </mask>
        <mask id={nightId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g className="la-rotate-cw-clock__spin">
            <path className="la-rotate-cw-clock__dusk" fill="#fff" stroke="none" d="M0 12h24v13H0z" />
            <path stroke="#000" strokeWidth={4.6} d="M16 8h5V3" />
          </g>
          <path className="la-rotate-cw-clock__hour" stroke="#000" d="m12 12 4 2" />
          <path className="la-rotate-cw-clock__minute" stroke="#000" d="M12 7v5" />
        </mask>
      </defs>
      <g className="la-rotate-cw-clock__fit">
        <g className="la-rotate-cw-clock__spin">
          <path d="M16 8h5V3" />
          <path d="m21 8-2.3-2.3A9.7 9.7 0 0 0 12 3a9 9 0 1 0 9 9" />
        </g>
        <path className="la-rotate-cw-clock__hands" d="M12 7v5l4 2" />
        <g mask={`url(#${dayId})`}>
          <path className="la-rotate-cw-clock__fx-hour" d="m12 12 4 2" />
          <path className="la-rotate-cw-clock__fx-minute" d="M12 7v5" />
        </g>
        <circle className="la-rotate-cw-clock__fx-night" cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" mask={`url(#${nightId})`} />
      </g>
    </svg>
  )
}

export default RotateCwClockIcon
