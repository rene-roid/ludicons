import { type SVGProps, useId } from 'react'

export interface MapPinMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off the map: while the pin is plucked up and hangs, the minus slides in under it to take its place; the pin
// drops, sticks by its tip, knocks the minus straight back out, and the hit sends the ink shooting up it until it
// is solid.
const css = `
.la-map-pin-minus .la-map-pin-minus__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-minus .la-map-pin-minus__fx-ink { opacity: 0; }
.la-map-pin-minus:hover .la-map-pin-minus__pin, .la-map-pin-minus.la-on .la-map-pin-minus__pin { animation: la-map-pin-minus-pin 1.15s both; }
.la-map-pin-minus:hover .la-map-pin-minus__dot, .la-map-pin-minus.la-on .la-map-pin-minus__dot { animation: la-map-pin-minus-dot 1.15s both; }
.la-map-pin-minus:hover .la-map-pin-minus__level, .la-map-pin-minus.la-on .la-map-pin-minus__level { animation: la-map-pin-minus-level 1.15s both; }
.la-map-pin-minus:hover .la-map-pin-minus__fx-ink, .la-map-pin-minus.la-on .la-map-pin-minus__fx-ink { animation: la-map-pin-minus-show-ink 1.15s both; }
.la-map-pin-minus:hover .la-map-pin-minus__minus, .la-map-pin-minus.la-on .la-map-pin-minus__minus { animation: la-map-pin-minus-minus 1.15s both; }
@keyframes la-map-pin-minus-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-minus-dot {
  0% { transform: none; animation-timing-function: linear; }
  29.565% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.391% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.348% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.304%, 100% { transform: none; }
}
@keyframes la-map-pin-minus-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-minus-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@keyframes la-map-pin-minus-minus {
  0% { transform: none; animation-timing-function: linear; }
  7.826% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.478% { transform: translate(-7px, 3.6px); animation-timing-function: linear; }
  33.478% { transform: translate(-7px, 3.6px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  44.348% { transform: translateX(1px); animation-timing-function: linear; }
  50.435% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.826%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-minus .la-map-pin-minus__pin, .la-map-pin-minus .la-map-pin-minus__dot, .la-map-pin-minus .la-map-pin-minus__level, .la-map-pin-minus .la-map-pin-minus__fx-ink, .la-map-pin-minus .la-map-pin-minus__minus { animation: none !important; } }
`

export function MapPinMinusIcon({ size = 24, animate, className, ...props }: MapPinMinusIconProps) {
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
      className={`la-map-pin-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-minus-level-${uid}`}>
          <path className="la-map-pin-minus__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-minus-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-minus__dot" cx="12" cy="10" r="2.6" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-map-pin-minus-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="5.4" d="M16 18h7" />
        </mask>
      </defs>
      <g className="la-map-pin-minus__pin">
        <path d="M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" />
        <circle className="la-map-pin-minus__dot" cx="12" cy="10" r="3" />
      </g>
      <g mask={`url(#la-map-pin-minus-beside-${uid})`}>
        <g className="la-map-pin-minus__pin">
          <g mask={`url(#la-map-pin-minus-eye-${uid})`}>
            <g clipPath={`url(#la-map-pin-minus-level-${uid})`}>
              <path className="la-map-pin-minus__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-map-pin-minus__minus" d="M16 18h6" />
    </svg>
  )
}

export default MapPinMinusIcon
