import { type SVGProps, useId } from 'react'

export interface RotateCwFadingClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The trail fades: the arrow winds up and the gaps in its trail close one by one, then it races round clockwise and
// takes day and night round with it, the hands flying forwards, white in the dark; as it brakes the fresh trail
// crumbles from its old end into dashes again.
const css = `
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-gap-a, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-gap-b, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-gap-c, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-hour, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-minute, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-night { opacity: 0; }
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-hour { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__minute { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__hour { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fit, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fit { animation: la-rotate-cw-fading-clock-fit 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__spin, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__spin { animation: la-rotate-cw-fading-clock-spin 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__hands, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__hands { animation: la-rotate-cw-fading-clock-hands 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-minute, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-minute { animation: la-rotate-cw-fading-clock-fx-minute 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-hour, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-hour { animation: la-rotate-cw-fading-clock-fx-hour 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__minute, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__minute { animation: la-rotate-cw-fading-clock-minute 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__hour, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__hour { animation: la-rotate-cw-fading-clock-hour 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-night, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-night { animation: la-rotate-cw-fading-clock-night 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__dusk, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__dusk { animation: la-rotate-cw-fading-clock-dusk 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-gap-a, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-gap-a { animation: la-rotate-cw-fading-clock-gap-a 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-gap-b, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-gap-b { animation: la-rotate-cw-fading-clock-gap-b 1.2s both; }
.la-rotate-cw-fading-clock:hover .la-rotate-cw-fading-clock__fx-gap-c, .la-rotate-cw-fading-clock.la-on .la-rotate-cw-fading-clock__fx-gap-c { animation: la-rotate-cw-fading-clock-gap-c 1.2s both; }
@keyframes la-rotate-cw-fading-clock-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 53.33% { transform: scale(.86); animation-timing-function: ease-in-out; }
  74.17%, 100% { transform: none; }
}
@keyframes la-rotate-cw-fading-clock-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.33%, 100% { transform: none; }
}
@keyframes la-rotate-cw-fading-clock-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  79.58%, 100% { opacity: 1; }
}
@keyframes la-rotate-cw-fading-clock-fx-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18.33% { opacity: 1; transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  79.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-cw-fading-clock-fx-hour {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18.33% { opacity: 1; transform: rotate(-15deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.67%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-cw-fading-clock-minute {
  0%, 3.33% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  79.25%, 100% { transform: none; }
}
@keyframes la-rotate-cw-fading-clock-hour {
  0%, 3.33% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.25%, 100% { transform: none; }
}
@keyframes la-rotate-cw-fading-clock-night {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; animation-timing-function: steps(1, end); }
  79.58%, 100% { opacity: 0; }
}
@keyframes la-rotate-cw-fading-clock-dusk {
  0%, 4.17% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 65.83% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  79.58% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-rotate-cw-fading-clock-gap-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  77.5%, 100% { opacity: 0; }
}
@keyframes la-rotate-cw-fading-clock-gap-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; animation-timing-function: steps(1, end); }
  84.17%, 100% { opacity: 0; }
}
@keyframes la-rotate-cw-fading-clock-gap-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fit, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__spin, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__hands, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-minute, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-hour, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__minute, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__hour, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-night, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__dusk, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-gap-a, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-gap-b, .la-rotate-cw-fading-clock .la-rotate-cw-fading-clock__fx-gap-c { animation: none !important; } }
`

export function RotateCwFadingClockIcon({ size = 24, animate, className, ...props }: RotateCwFadingClockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-rotate-cw-fading-clock-day-${uid}`
  const nightId = `la-rotate-cw-fading-clock-night-${uid}`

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
      className={`la-rotate-cw-fading-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={dayId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-rotate-cw-fading-clock__spin">
            <path className="la-rotate-cw-fading-clock__dusk" fill="#000" stroke="none" d="M0 12h24v13H0z" />
          </g>
        </mask>
        <mask id={nightId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g className="la-rotate-cw-fading-clock__spin">
            <path className="la-rotate-cw-fading-clock__dusk" fill="#fff" stroke="none" d="M0 12h24v13H0z" />
            <path stroke="#000" strokeWidth={4.6} d="M16 8h5V3" />
          </g>
          <path className="la-rotate-cw-fading-clock__hour" stroke="#000" d="m12 12 4 2" />
          <path className="la-rotate-cw-fading-clock__minute" stroke="#000" d="M12 7v5" />
        </mask>
      </defs>
      <g className="la-rotate-cw-fading-clock__fit">
        <g className="la-rotate-cw-fading-clock__spin">
          <path d="M12 3a9.75 9.75 0 0 1 6.74 2.74" />
          <path d="M18.74 5.74 21 8" />
          <path d="M21 8V3" />
          <path d="M7.5 19.794c-6-3.464-6-12.124 0-15.588" />
          <path d="M7.5 4.206A9 9 0 0 1 12 3" />
          <path d="M14 20.775A9 9 0 0 1 12 21" />
          <path d="M19 17.656a9 9 0 0 1-1.5 1.456" />
          <path d="M21 12a9 9 0 0 1-.228 2" />
          <path d="M21 8h-5" />
          <path className="la-rotate-cw-fading-clock__fx-gap-a" d="M20.772 14A9 9 0 0 1 19 17.656" />
          <path className="la-rotate-cw-fading-clock__fx-gap-b" d="M17.5 19.112A9 9 0 0 1 14 20.775" />
          <path className="la-rotate-cw-fading-clock__fx-gap-c" d="M12 21A9 9 0 0 1 7.5 19.794" />
        </g>
        <path className="la-rotate-cw-fading-clock__hands" d="M12 7v5l4 2" />
        <g mask={`url(#${dayId})`}>
          <path className="la-rotate-cw-fading-clock__fx-hour" d="m12 12 4 2" />
          <path className="la-rotate-cw-fading-clock__fx-minute" d="M12 7v5" />
        </g>
        <circle className="la-rotate-cw-fading-clock__fx-night" cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" mask={`url(#${nightId})`} />
      </g>
    </svg>
  )
}

export default RotateCwFadingClockIcon
