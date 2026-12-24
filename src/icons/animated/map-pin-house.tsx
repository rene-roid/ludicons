import { type SVGProps, useId } from 'react'

export interface MapPinHouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Home is here: the pin is plucked up, hangs, drops and sticks by its tip right beside the house; the hit sends
// the ink shooting up the pin and then over the house, and both stand there solid, the lit front door shining
// white; then the ink runs out.
const css = `
.la-map-pin-house .la-map-pin-house__pin { transform-box: view-box; transform-origin: 10px 22px; }
.la-map-pin-house .la-map-pin-house__fx-ink, .la-map-pin-house .la-map-pin-house__fx-night { opacity: 0; }
.la-map-pin-house:hover .la-map-pin-house__pin, .la-map-pin-house.la-on .la-map-pin-house__pin { animation: la-map-pin-house-pin 1.15s both; }
.la-map-pin-house:hover .la-map-pin-house__dot, .la-map-pin-house.la-on .la-map-pin-house__dot { animation: la-map-pin-house-dot 1.15s both; }
.la-map-pin-house:hover .la-map-pin-house__level, .la-map-pin-house.la-on .la-map-pin-house__level { animation: la-map-pin-house-level 1.15s both; }
.la-map-pin-house:hover .la-map-pin-house__fx-ink, .la-map-pin-house.la-on .la-map-pin-house__fx-ink { animation: la-map-pin-house-show-ink 1.15s both; }
.la-map-pin-house:hover .la-map-pin-house__evening, .la-map-pin-house.la-on .la-map-pin-house__evening { animation: la-map-pin-house-evening 1.15s both; }
.la-map-pin-house:hover .la-map-pin-house__fx-night, .la-map-pin-house.la-on .la-map-pin-house__fx-night { animation: la-map-pin-house-show-night 1.15s both; }
.la-map-pin-house:hover .la-map-pin-house__door, .la-map-pin-house.la-on .la-map-pin-house__door { animation: la-map-pin-house-door 1.15s both; }
.la-map-pin-house:hover .la-map-pin-house__house, .la-map-pin-house.la-on .la-map-pin-house__house { animation: la-map-pin-house-house 1.15s both; }
@keyframes la-map-pin-house-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-4.5deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-4.5deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-house-dot {
  0% { transform: none; animation-timing-function: linear; }
  29.565% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.391% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.348% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.304%, 100% { transform: none; }
}
@keyframes la-map-pin-house-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-house-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@keyframes la-map-pin-house-evening {
  0% { transform: translateY(10px); animation-timing-function: linear; }
  46.957% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.391% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(10px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-house-show-night {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.957% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@keyframes la-map-pin-house-door {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  52.174% { opacity: 0; animation-timing-function: steps(1, end); }
  83.478%, 100% { opacity: 1; }
}
@keyframes la-map-pin-house-house {
  0% { transform: none; animation-timing-function: linear; }
  46.957% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.304% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.087%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-house .la-map-pin-house__pin, .la-map-pin-house .la-map-pin-house__dot, .la-map-pin-house .la-map-pin-house__level, .la-map-pin-house .la-map-pin-house__fx-ink, .la-map-pin-house .la-map-pin-house__evening, .la-map-pin-house .la-map-pin-house__fx-night, .la-map-pin-house .la-map-pin-house__door, .la-map-pin-house .la-map-pin-house__house { animation: none !important; } }
`

export function MapPinHouseIcon({ size = 24, animate, className, ...props }: MapPinHouseIconProps) {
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
      className={`la-map-pin-house${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-house-level-${uid}`}>
          <path className="la-map-pin-house__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-house-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-house__dot" cx="10" cy="10" r="2.6" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-map-pin-house-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="#000" strokeWidth="5" d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        </mask>
        <clipPath id={`la-map-pin-house-evening-${uid}`}>
          <path className="la-map-pin-house__evening" d="M12 13h12v11H12z" />
        </clipPath>
        <mask id={`la-map-pin-house-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="2.2" d="M18 22v-2.6" />
        </mask>
      </defs>
      <g className="la-map-pin-house__pin">
        <path d="M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2" />
        <circle className="la-map-pin-house__dot" cx="10" cy="10" r="3" />
      </g>
      <g mask={`url(#la-map-pin-house-beside-${uid})`}>
        <g className="la-map-pin-house__pin">
          <g mask={`url(#la-map-pin-house-eye-${uid})`}>
            <g clipPath={`url(#la-map-pin-house-level-${uid})`}>
              <path className="la-map-pin-house__fx-ink" fill="currentColor" d="M18 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C7.539 20.193 2 14.993 2 10a8 8 0 0 1 16 0z" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-map-pin-house__house">
        <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        <path className="la-map-pin-house__door" d="M18 22v-3" />
        <g mask={`url(#la-map-pin-house-lit-${uid})`}>
          <g clipPath={`url(#la-map-pin-house-evening-${uid})`}>
            <path className="la-map-pin-house__fx-night" fill="currentColor" d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default MapPinHouseIcon
