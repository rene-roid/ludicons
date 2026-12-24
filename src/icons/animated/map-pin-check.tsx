import { type SVGProps, useId } from 'react'

export interface MapPinCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Been there: the pin is plucked up, hangs while the tick is drawn back, drops and sticks by its tip; the hit
// sends the ink shooting up it until it is solid, and the tick is flicked out beside it.
const css = `
.la-map-pin-check .la-map-pin-check__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-check .la-map-pin-check__fx-ink { opacity: 0; }
.la-map-pin-check:hover .la-map-pin-check__pin, .la-map-pin-check.la-on .la-map-pin-check__pin { animation: la-map-pin-check-pin 1.15s both; }
.la-map-pin-check:hover .la-map-pin-check__dot, .la-map-pin-check.la-on .la-map-pin-check__dot { animation: la-map-pin-check-dot 1.15s both; }
.la-map-pin-check:hover .la-map-pin-check__level, .la-map-pin-check.la-on .la-map-pin-check__level { animation: la-map-pin-check-level 1.15s both; }
.la-map-pin-check:hover .la-map-pin-check__fx-ink, .la-map-pin-check.la-on .la-map-pin-check__fx-ink { animation: la-map-pin-check-show-ink 1.15s both; }
.la-map-pin-check:hover .la-map-pin-check__tick, .la-map-pin-check.la-on .la-map-pin-check__tick { animation: la-map-pin-check-tick 1.15s both; }
@keyframes la-map-pin-check-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-check-dot {
  0% { transform: none; animation-timing-function: linear; }
  29.565% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.391% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.348% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.304%, 100% { transform: none; }
}
@keyframes la-map-pin-check-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-check-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@keyframes la-map-pin-check-tick {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.87% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  46.957% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.913%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-check .la-map-pin-check__pin, .la-map-pin-check .la-map-pin-check__dot, .la-map-pin-check .la-map-pin-check__level, .la-map-pin-check .la-map-pin-check__fx-ink, .la-map-pin-check .la-map-pin-check__tick { animation: none !important; } }
`

export function MapPinCheckIcon({ size = 24, animate, className, ...props }: MapPinCheckIconProps) {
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
      className={`la-map-pin-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-check-level-${uid}`}>
          <path className="la-map-pin-check__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-check-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-check__dot" cx="12" cy="10" r="2.6" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-map-pin-check-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="5.4" d="m16 18 2 2 4-4" />
        </mask>
      </defs>
      <g className="la-map-pin-check__pin">
        <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .813-.728" />
        <circle className="la-map-pin-check__dot" cx="12" cy="10" r="3" />
      </g>
      <g mask={`url(#la-map-pin-check-beside-${uid})`}>
        <g className="la-map-pin-check__pin">
          <g mask={`url(#la-map-pin-check-eye-${uid})`}>
            <g clipPath={`url(#la-map-pin-check-level-${uid})`}>
              <path className="la-map-pin-check__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-map-pin-check__tick" pathLength={1} d="m16 18 2 2 4-4" />
    </svg>
  )
}

export default MapPinCheckIcon
