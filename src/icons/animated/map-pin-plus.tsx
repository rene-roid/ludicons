import { type SVGProps, useId } from 'react'

export interface MapPinPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more place: the pin is plucked up and the upright of the plus goes up with it, leaving a minus on the map;
// they hang there, then drop at the same moment, the pin sticks by its tip, the plus is whole, and the hit sends
// the ink shooting up the pin until it is solid.
const css = `
.la-map-pin-plus .la-map-pin-plus__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-plus .la-map-pin-plus__fx-ink { opacity: 0; }
.la-map-pin-plus:hover .la-map-pin-plus__pin, .la-map-pin-plus.la-on .la-map-pin-plus__pin { animation: la-map-pin-plus-pin 1.15s both; }
.la-map-pin-plus:hover .la-map-pin-plus__dot, .la-map-pin-plus.la-on .la-map-pin-plus__dot { animation: la-map-pin-plus-dot 1.15s both; }
.la-map-pin-plus:hover .la-map-pin-plus__level, .la-map-pin-plus.la-on .la-map-pin-plus__level { animation: la-map-pin-plus-level 1.15s both; }
.la-map-pin-plus:hover .la-map-pin-plus__fx-ink, .la-map-pin-plus.la-on .la-map-pin-plus__fx-ink { animation: la-map-pin-plus-show-ink 1.15s both; }
.la-map-pin-plus:hover .la-map-pin-plus__bar, .la-map-pin-plus.la-on .la-map-pin-plus__bar { animation: la-map-pin-plus-bar 1.15s both; }
.la-map-pin-plus:hover .la-map-pin-plus__row, .la-map-pin-plus.la-on .la-map-pin-plus__row { animation: la-map-pin-plus-row 1.15s both; }
@keyframes la-map-pin-plus-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-plus-dot {
  0% { transform: none; animation-timing-function: linear; }
  29.565% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.391% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.348% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.304%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@keyframes la-map-pin-plus-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-8px); animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-8.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.174%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-row {
  0% { transform: none; animation-timing-function: linear; }
  37.391% { transform: none; animation-timing-function: steps(1, end); }
  38.261% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.174%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-plus .la-map-pin-plus__pin, .la-map-pin-plus .la-map-pin-plus__dot, .la-map-pin-plus .la-map-pin-plus__level, .la-map-pin-plus .la-map-pin-plus__fx-ink, .la-map-pin-plus .la-map-pin-plus__bar, .la-map-pin-plus .la-map-pin-plus__row { animation: none !important; } }
`

export function MapPinPlusIcon({ size = 24, animate, className, ...props }: MapPinPlusIconProps) {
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
      className={`la-map-pin-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-plus-level-${uid}`}>
          <path className="la-map-pin-plus__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-plus-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-plus__dot" cx="12" cy="10" r="2.6" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-map-pin-plus-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="5.4" d="M16 18h6M19 15v6" />
        </mask>
      </defs>
      <g className="la-map-pin-plus__pin">
        <path d="M19.914 11.105A7 7 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" />
        <circle className="la-map-pin-plus__dot" cx="12" cy="10" r="3" />
      </g>
      <g mask={`url(#la-map-pin-plus-beside-${uid})`}>
        <g className="la-map-pin-plus__pin">
          <g mask={`url(#la-map-pin-plus-eye-${uid})`}>
            <g clipPath={`url(#la-map-pin-plus-level-${uid})`}>
              <path className="la-map-pin-plus__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-map-pin-plus__row" d="M16 18h6" />
      <path className="la-map-pin-plus__bar" d="M19 15v6" />
    </svg>
  )
}

export default MapPinPlusIcon
