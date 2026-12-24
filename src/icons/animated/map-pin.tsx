import { type SVGProps, useId } from 'react'

export interface MapPinIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// You are here: the pin is plucked up, hangs for a moment, drops and sticks by its tip with an impact line on each
// side, and the hit sends the ink shooting up it until it is solid with a white eye; then it stands up straight
// and the ink runs out.
const css = `
.la-map-pin .la-map-pin__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin .la-map-pin__fx-ink, .la-map-pin .la-map-pin__fx-ping { opacity: 0; }
.la-map-pin:hover .la-map-pin__pin, .la-map-pin.la-on .la-map-pin__pin { animation: la-map-pin-pin 1.15s both; }
.la-map-pin:hover .la-map-pin__dot, .la-map-pin.la-on .la-map-pin__dot { animation: la-map-pin-dot 1.15s both; }
.la-map-pin:hover .la-map-pin__level, .la-map-pin.la-on .la-map-pin__level { animation: la-map-pin-level 1.15s both; }
.la-map-pin:hover .la-map-pin__fx-ink, .la-map-pin.la-on .la-map-pin__fx-ink { animation: la-map-pin-show-ink 1.15s both; }
.la-map-pin:hover .la-map-pin__fx-ping, .la-map-pin.la-on .la-map-pin__fx-ping { animation: la-map-pin-show-ping 1.15s both; }
@keyframes la-map-pin-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-dot {
  0% { transform: none; animation-timing-function: linear; }
  29.565% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.391% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.348% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.304%, 100% { transform: none; }
}
@keyframes la-map-pin-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@keyframes la-map-pin-show-ping {
  0% { opacity: 0; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  38.348% { opacity: 1; stroke-dasharray: .35 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  48.696% { opacity: 1; stroke-dasharray: .8 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  62.609% { opacity: 1; stroke-dasharray: .8 2; stroke-dashoffset: -.75; animation-timing-function: steps(1, end); }
  62.696%, 100% { opacity: 0; stroke-dasharray: .8 2; stroke-dashoffset: -.75; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin .la-map-pin__pin, .la-map-pin .la-map-pin__dot, .la-map-pin .la-map-pin__level, .la-map-pin .la-map-pin__fx-ink, .la-map-pin .la-map-pin__fx-ping { animation: none !important; } }
`

export function MapPinIcon({ size = 24, animate, className, ...props }: MapPinIconProps) {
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
      className={`la-map-pin${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-level-${uid}`}>
          <path className="la-map-pin__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin__dot" cx="12" cy="10" r="2.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-map-pin__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle className="la-map-pin__dot" cx="12" cy="10" r="3" />
        <g mask={`url(#la-map-pin-eye-${uid})`}>
          <g clipPath={`url(#la-map-pin-level-${uid})`}>
            <path className="la-map-pin__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
          </g>
        </g>
      </g>
      <path className="la-map-pin__fx-ping" pathLength={1} d="M5.8 22 1.4 20" />
      <path className="la-map-pin__fx-ping" pathLength={1} d="m18.2 22 4.4-2" />
    </svg>
  )
}

export default MapPinIcon
