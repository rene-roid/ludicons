import type { SVGProps } from 'react'

export interface MapPinXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pin is plucked off the map, hangs tilted, drops and sticks in the ground by its tip, then stands up straight
// (shared by map-pin-*). The X is wiped away while the pin is up; no sooner is
// it down than the spot is crossed out, one stroke, two strokes, and the pin takes a knock from each of them.
const css = `
.la-map-pin-x .la-map-pin-x__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-x:hover .la-map-pin-x__jolt, .la-map-pin-x.la-on .la-map-pin-x__jolt { animation: la-map-pin-x-jolt 1s both; }
.la-map-pin-x:hover .la-map-pin-x__pin, .la-map-pin-x.la-on .la-map-pin-x__pin { animation: la-map-pin-x-drop 1s both; }
.la-map-pin-x:hover .la-map-pin-x__dot, .la-map-pin-x.la-on .la-map-pin-x__dot { animation: la-map-pin-x-lag 1s both; }
.la-map-pin-x:hover .la-map-pin-x__cross-a, .la-map-pin-x.la-on .la-map-pin-x__cross-a { animation: la-map-pin-x-strike-a 1s both; }
.la-map-pin-x:hover .la-map-pin-x__cross-b, .la-map-pin-x.la-on .la-map-pin-x__cross-b { animation: la-map-pin-x-strike-b 1s both; }
@keyframes la-map-pin-x-jolt {
  0%, 50% { transform: none; animation-timing-function: steps(1, end); }
  50.1% { transform: translate(0.9px, 0.9px); animation-timing-function: linear; }
  53.5% { transform: translate(0.9px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 63.5% { transform: none; animation-timing-function: steps(1, end); }
  63.6% { transform: translate(-0.9px, 0.9px); animation-timing-function: linear; }
  67% { transform: translate(-0.9px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-map-pin-x-drop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  34% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 51% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-x-lag {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-map-pin-x-strike-a {
  0%, 4% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; stroke-dasharray: .12 2; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; stroke-dasharray: .12 2; animation-timing-function: steps(1, end); }
  45% { opacity: 1; stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  50%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-map-pin-x-strike-b {
  0%, 4% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; stroke-dasharray: .12 2; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; stroke-dasharray: .12 2; animation-timing-function: steps(1, end); }
  58.5% { opacity: 1; stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  63.5%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-x .la-map-pin-x__jolt, .la-map-pin-x .la-map-pin-x__pin, .la-map-pin-x .la-map-pin-x__dot, .la-map-pin-x .la-map-pin-x__cross-a, .la-map-pin-x .la-map-pin-x__cross-b { animation: none !important; } }
`

export function MapPinXIcon({ size = 24, animate, className, ...props }: MapPinXIconProps) {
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
      <g className="la-map-pin-x__jolt">
        <g className="la-map-pin-x__pin">
          <path d="M19.752 11.901A7.8 7.8 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0l.09-.077" />
          <circle className="la-map-pin-x__dot" cx="12" cy="10" r="3" />
        </g>
      </g>
      <path className="la-map-pin-x__cross-a" pathLength={1} d="m21.5 15.5-5 5" />
      <path className="la-map-pin-x__cross-b" pathLength={1} d="m21.5 20.5-5-5" />
    </svg>
  )
}

export default MapPinXIcon
