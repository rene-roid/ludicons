import { type SVGProps, useId } from 'react'

export interface GlobeClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day goes by: the hands race round and night comes over the edge of the globe, passes across it, the lines white
// in the dark, and leaves on the far side as the hands glide back to the time.
const css = `
.la-globe-clock .la-globe-clock__fx-hour, .la-globe-clock .la-globe-clock__fx-minute { transform-box: view-box; transform-origin: 17px 7px; }
.la-globe-clock .la-globe-clock__fx-hour, .la-globe-clock .la-globe-clock__fx-minute { opacity: 0; }
.la-globe-clock .la-globe-clock__fx-night { opacity: 0; }
.la-globe-clock:hover .la-globe-clock__fx-minute, .la-globe-clock.la-on .la-globe-clock__fx-minute { animation: la-globe-clock-minute 1.22s both; }
.la-globe-clock:hover .la-globe-clock__fx-hour, .la-globe-clock.la-on .la-globe-clock__fx-hour { animation: la-globe-clock-hour 1.22s both; }
.la-globe-clock:hover .la-globe-clock__hands, .la-globe-clock.la-on .la-globe-clock__hands { animation: la-globe-clock-hands-hide 1.22s both; }
.la-globe-clock:hover .la-globe-clock__fx-night-edge, .la-globe-clock.la-on .la-globe-clock__fx-night-edge { animation: la-globe-clock-night 1.22s both; }
.la-globe-clock:hover .la-globe-clock__fx-night, .la-globe-clock.la-on .la-globe-clock__fx-night { animation: la-globe-clock-night-show 1.22s both; }
@keyframes la-globe-clock-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.66% { opacity: 1; transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88.52% { opacity: 1; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  89.34% { opacity: 0; transform: rotate(720deg); animation-timing-function: steps(1, end); }
  89.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-globe-clock-hour {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.66% { opacity: 1; transform: rotate(-15deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  88.52% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  89.34% { opacity: 0; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  89.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-globe-clock-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.05% { opacity: 0; animation-timing-function: steps(1, end); }
  89.34%, 100% { opacity: 1; }
}
@keyframes la-globe-clock-night {
  0% { transform: translate(-21px, 8.5px); animation-timing-function: linear; }
  9.02% { transform: translate(-21px, 8.5px); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  39.34% { transform: none; animation-timing-function: linear; }
  55.74% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  86.07%, 100% { transform: translate(21px, -8.5px); }
}
@keyframes la-globe-clock-night-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.02% { opacity: 1; animation-timing-function: steps(1, end); }
  86.07%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-clock .la-globe-clock__fx-minute, .la-globe-clock .la-globe-clock__fx-hour, .la-globe-clock .la-globe-clock__hands, .la-globe-clock .la-globe-clock__fx-night-edge, .la-globe-clock .la-globe-clock__fx-night { animation: none !important; } }
`

export function GlobeClockIcon({ size = 24, animate, className, ...props }: GlobeClockIconProps) {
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
      className={`la-globe-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-globe-clock-disc-${uid}`}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <clipPath id={`la-globe-clock-dark-${uid}`}>
          <circle className="la-globe-clock__fx-night-edge" cx="12" cy="12" r="12.5" />
        </clipPath>
        <mask id={`la-globe-clock-badge-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="17" cy="7" r="7.4" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-globe-clock-lines-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-globe-clock__fx-night">
            <path clipPath={`url(#la-globe-clock-dark-${uid})`} stroke="#000" strokeWidth={1.6} strokeLinecap="butt" d="M3.4 12h7M8.3 9a16 16 0 0 0-.3 3c.2 3.500 1.500 6.500 3.400 9M15.800 14.800C15 17.500 14 19.500 12.600 21" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-globe-clock-lines-${uid})`}>
        <path d="M15.5 15.758A14.5 14.5 0 0 1 12.001 22 10 10 0 0 1 9.5 2.316" />
        <path d="M2 12h7.5" />
        <path d="M21.678 14.5a10 10 0 0 1-9.677 7.5 14.48 14.48 0 0 1-4.009-10 16 16 0 0 1 .307-3" />
        <g className="la-globe-clock__fx-night" mask={`url(#la-globe-clock-badge-${uid})`}>
          <g className="la-globe-clock__fx-night-disc" clipPath={`url(#la-globe-clock-disc-${uid})`}>
            <circle className="la-globe-clock__fx-night-edge" cx="12" cy="12" r="12.5" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <circle cx="17" cy="7" r="5" />
      <path className="la-globe-clock__hands" d="M17 5.5v1.7l1 .625" />
      <path className="la-globe-clock__fx-minute" d="M17 5.5v1.7" />
      <path className="la-globe-clock__fx-hour" d="m17 7.2 1 .625" />
    </svg>
  )
}

export default GlobeClockIcon
