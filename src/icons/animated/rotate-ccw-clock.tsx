import { type SVGProps, useId } from 'react'

export interface RotateCcwClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Back in time: night rises in the lower half of the dial, the arrow winds up and races round anticlockwise, and
// takes day and night round with it, the hands flying backwards, white in the dark and black in the light; then
// night sinks away.
const css = `
.la-rotate-ccw-clock .la-rotate-ccw-clock__fx-hour, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-minute, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-night { opacity: 0; }
.la-rotate-ccw-clock .la-rotate-ccw-clock__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-clock .la-rotate-ccw-clock__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-clock .la-rotate-ccw-clock__fx-minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-clock .la-rotate-ccw-clock__fx-hour { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-clock .la-rotate-ccw-clock__minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-clock .la-rotate-ccw-clock__hour { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__fit, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__fit { animation: la-rotate-ccw-clock-fit 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__spin, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__spin { animation: la-rotate-ccw-clock-spin 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__hands, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__hands { animation: la-rotate-ccw-clock-hands 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__fx-minute, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__fx-minute { animation: la-rotate-ccw-clock-fx-minute 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__fx-hour, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__fx-hour { animation: la-rotate-ccw-clock-fx-hour 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__minute, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__minute { animation: la-rotate-ccw-clock-minute 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__hour, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__hour { animation: la-rotate-ccw-clock-hour 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__fx-night, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__fx-night { animation: la-rotate-ccw-clock-night 1.2s both; }
.la-rotate-ccw-clock:hover .la-rotate-ccw-clock__dusk, .la-rotate-ccw-clock.la-on .la-rotate-ccw-clock__dusk { animation: la-rotate-ccw-clock-dusk 1.2s both; }
@keyframes la-rotate-ccw-clock-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 53.33% { transform: scale(.86); animation-timing-function: ease-in-out; }
  74.17%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-clock-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  79.33%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-clock-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  91.25%, 100% { opacity: 1; }
}
@keyframes la-rotate-ccw-clock-fx-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18.33% { opacity: 1; transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { opacity: 1; transform: rotate(-720deg); animation-timing-function: steps(1, end); }
  79.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-ccw-clock-fx-hour {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18.33% { opacity: 1; transform: rotate(15deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { opacity: 1; transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  79.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-ccw-clock-minute {
  0%, 3.33% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(-720deg); animation-timing-function: steps(1, end); }
  79.25%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-clock-hour {
  0%, 3.33% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  79.25%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-clock-night {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; animation-timing-function: steps(1, end); }
  91.25%, 100% { opacity: 0; }
}
@keyframes la-rotate-ccw-clock-dusk {
  0%, 4.17% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 77.5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  91.25% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  91.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-ccw-clock .la-rotate-ccw-clock__fit, .la-rotate-ccw-clock .la-rotate-ccw-clock__spin, .la-rotate-ccw-clock .la-rotate-ccw-clock__hands, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-minute, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-hour, .la-rotate-ccw-clock .la-rotate-ccw-clock__minute, .la-rotate-ccw-clock .la-rotate-ccw-clock__hour, .la-rotate-ccw-clock .la-rotate-ccw-clock__fx-night, .la-rotate-ccw-clock .la-rotate-ccw-clock__dusk { animation: none !important; } }
`

export function RotateCcwClockIcon({ size = 24, animate, className, ...props }: RotateCcwClockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-rotate-ccw-clock-day-${uid}`
  const nightId = `la-rotate-ccw-clock-night-${uid}`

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
      className={`la-rotate-ccw-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={dayId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-rotate-ccw-clock__spin">
            <path className="la-rotate-ccw-clock__dusk" fill="#000" stroke="none" d="M0 12h24v13H0z" />
          </g>
        </mask>
        <mask id={nightId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g className="la-rotate-ccw-clock__spin">
            <path className="la-rotate-ccw-clock__dusk" fill="#fff" stroke="none" d="M0 12h24v13H0z" />
            <path stroke="#000" strokeWidth={4.6} d="M3 3v5h5" />
          </g>
          <path className="la-rotate-ccw-clock__hour" stroke="#000" d="m12 12 4 2" />
          <path className="la-rotate-ccw-clock__minute" stroke="#000" d="M12 7v5" />
        </mask>
      </defs>
      <g className="la-rotate-ccw-clock__fit">
        <g className="la-rotate-ccw-clock__spin">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </g>
        <path className="la-rotate-ccw-clock__hands" d="M12 7v5l4 2" />
        <g mask={`url(#${dayId})`}>
          <path className="la-rotate-ccw-clock__fx-hour" d="m12 12 4 2" />
          <path className="la-rotate-ccw-clock__fx-minute" d="M12 7v5" />
        </g>
        <circle className="la-rotate-ccw-clock__fx-night" cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" mask={`url(#${nightId})`} />
      </g>
    </svg>
  )
}

export default RotateCcwClockIcon
