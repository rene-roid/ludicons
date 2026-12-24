import { type SVGProps, useId } from 'react'

export interface MapPinXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not here: the pin is plucked up while the X is wiped away; it drops, sticks by its tip and the hit sends the ink
// shooting up it until it is solid; no sooner is it black than the spot is crossed out, one stroke, two strokes,
// and the pin takes a knock from each of them.
const css = `
.la-map-pin-x .la-map-pin-x__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-x .la-map-pin-x__fx-ink { opacity: 0; }
.la-map-pin-x:hover .la-map-pin-x__pin, .la-map-pin-x.la-on .la-map-pin-x__pin { animation: la-map-pin-x-pin 1.15s both; }
.la-map-pin-x:hover .la-map-pin-x__dot, .la-map-pin-x.la-on .la-map-pin-x__dot { animation: la-map-pin-x-dot 1.15s both; }
.la-map-pin-x:hover .la-map-pin-x__level, .la-map-pin-x.la-on .la-map-pin-x__level { animation: la-map-pin-x-level 1.15s both; }
.la-map-pin-x:hover .la-map-pin-x__fx-ink, .la-map-pin-x.la-on .la-map-pin-x__fx-ink { animation: la-map-pin-x-show-ink 1.15s both; }
.la-map-pin-x:hover .la-map-pin-x__knock, .la-map-pin-x.la-on .la-map-pin-x__knock { animation: la-map-pin-x-knock 1.15s both; }
.la-map-pin-x:hover .la-map-pin-x__one, .la-map-pin-x.la-on .la-map-pin-x__one { animation: la-map-pin-x-one 1.15s both; }
.la-map-pin-x:hover .la-map-pin-x__two, .la-map-pin-x.la-on .la-map-pin-x__two { animation: la-map-pin-x-two 1.15s both; }
@keyframes la-map-pin-x-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-x-dot {
  0% { transform: none; animation-timing-function: linear; }
  29.565% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.391% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.348% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.304%, 100% { transform: none; }
}
@keyframes la-map-pin-x-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  75.652% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.043% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  96.522%, 100% { transform: none; }
}
@keyframes la-map-pin-x-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  93.043%, 100% { opacity: 0; }
}
@keyframes la-map-pin-x-knock {
  0% { transform: none; animation-timing-function: linear; }
  52.174% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.348% { transform: translate(-.7px, .7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.609% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.522% { transform: translate(.7px, .7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.261%, 100% { transform: none; }
}
@keyframes la-map-pin-x-one {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.391% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  17.478% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  46.957% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  53.043%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-map-pin-x-two {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.391% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  17.478% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  59.13% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  65.217%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-x .la-map-pin-x__pin, .la-map-pin-x .la-map-pin-x__dot, .la-map-pin-x .la-map-pin-x__level, .la-map-pin-x .la-map-pin-x__fx-ink, .la-map-pin-x .la-map-pin-x__knock, .la-map-pin-x .la-map-pin-x__one, .la-map-pin-x .la-map-pin-x__two { animation: none !important; } }
`

export function MapPinXIcon({ size = 24, animate, className, ...props }: MapPinXIconProps) {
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
      className={`la-map-pin-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-x-level-${uid}`}>
          <path className="la-map-pin-x__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-x-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-x__dot" cx="12" cy="10" r="2.6" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-map-pin-x-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-map-pin-x__one" pathLength={1} stroke="#000" strokeWidth="5.2" d="m21.5 15.5-5 5" />
          <path className="la-map-pin-x__two" pathLength={1} stroke="#000" strokeWidth="5.2" d="m21.5 20.5-5-5" />
        </mask>
      </defs>
      <g className="la-map-pin-x__knock">
        <g className="la-map-pin-x__pin">
          <path d="M19.752 11.901A7.8 7.8 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0l.09-.077" />
          <circle className="la-map-pin-x__dot" cx="12" cy="10" r="3" />
        </g>
        <g mask={`url(#la-map-pin-x-beside-${uid})`}>
          <g className="la-map-pin-x__pin">
            <g mask={`url(#la-map-pin-x-eye-${uid})`}>
              <g clipPath={`url(#la-map-pin-x-level-${uid})`}>
                <path className="la-map-pin-x__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <path className="la-map-pin-x__one" pathLength={1} d="m21.5 15.5-5 5" />
      <path className="la-map-pin-x__two" pathLength={1} d="m21.5 20.5-5-5" />
    </svg>
  )
}

export default MapPinXIcon
