import type { SVGProps } from 'react'

export interface PersonCyclingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cycling: the rider pedals two full turns, the spokes flashing round in the wheels and the wind streaming past behind, and coasts to a stop.
// Lucide joins the leg with the body, so while it pedals they are swapped for exact stand-ins split at the hip and the knee; the
// foot goes round a crank.
const css = `
.la-person-cycling .la-person-cycling__fx-limb, .la-person-cycling .la-person-cycling__fx-wind-a, .la-person-cycling .la-person-cycling__fx-wind-b, .la-person-cycling .la-person-cycling__fx-wind-c { opacity: 0; }
.la-person-cycling .la-person-cycling__fx-back { transform-box: view-box; transform-origin: 5.5px 17.5px; transform: scale(0); }
.la-person-cycling .la-person-cycling__fx-front { transform-box: view-box; transform-origin: 18.5px 17.5px; transform: scale(0); }
.la-person-cycling .la-person-cycling__thigh { transform-box: view-box; transform-origin: 9.408px 11.408px; }
.la-person-cycling .la-person-cycling__shin { transform-box: view-box; transform-origin: 11.848px 14.063px; }
.la-person-cycling:hover .la-person-cycling__joined, .la-person-cycling.la-on .la-person-cycling__joined { animation: la-person-cycling-joined 1s both; }
.la-person-cycling:hover .la-person-cycling__fx-limb, .la-person-cycling.la-on .la-person-cycling__fx-limb { animation: la-person-cycling-fx-limb 1s both; }
.la-person-cycling:hover .la-person-cycling__thigh, .la-person-cycling.la-on .la-person-cycling__thigh { animation: la-person-cycling-thigh 1s linear both; }
.la-person-cycling:hover .la-person-cycling__shin, .la-person-cycling.la-on .la-person-cycling__shin { animation: la-person-cycling-shin 1s linear both; }
.la-person-cycling:hover .la-person-cycling__fx-wind-a, .la-person-cycling.la-on .la-person-cycling__fx-wind-a { animation: la-person-cycling-fx-wind-a 1s both; }
.la-person-cycling:hover .la-person-cycling__fx-wind-b, .la-person-cycling.la-on .la-person-cycling__fx-wind-b { animation: la-person-cycling-fx-wind-b 1s both; }
.la-person-cycling:hover .la-person-cycling__fx-wind-c, .la-person-cycling.la-on .la-person-cycling__fx-wind-c { animation: la-person-cycling-fx-wind-c 1s both; }
.la-person-cycling:hover .la-person-cycling__fx-back, .la-person-cycling.la-on .la-person-cycling__fx-back { animation: la-person-cycling-spokes 1s both; }
.la-person-cycling:hover .la-person-cycling__fx-front, .la-person-cycling.la-on .la-person-cycling__fx-front { animation: la-person-cycling-spokes 1s both; }
@keyframes la-person-cycling-spokes {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.4, .2, .6, .85); }
  88% { transform: rotate(700deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  98%, 100% { transform: rotate(720deg) scale(0); }
}
@keyframes la-person-cycling-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-person-cycling-fx-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-person-cycling-thigh {
  0% { transform: rotate(39.1deg); }
  4.2% { transform: rotate(41.6deg); }
  12.5% { transform: rotate(62.4deg); }
  16.7% { transform: rotate(77.4deg); }
  20.8% { transform: rotate(84.2deg); }
  25% { transform: rotate(73.5deg); }
  33.3% { transform: rotate(37.5deg); }
  41.7% { transform: rotate(23.4deg); }
  45.8% { transform: rotate(24.8deg); }
  50% { transform: rotate(39.1deg); }
  58.3% { transform: rotate(76.3deg); }
  62.5% { transform: rotate(84.3deg); }
  66.7% { transform: rotate(75deg); }
  70.8% { transform: rotate(54.3deg); }
  75% { transform: rotate(38.5deg); }
  83.3% { transform: rotate(23.7deg); }
  87.5% { transform: rotate(23.7deg); }
  95.8% { transform: rotate(36.6deg); }
  100% { transform: none; }
}
@keyframes la-person-cycling-shin {
  0% { transform: rotate(-80.1deg); }
  4.2% { transform: rotate(-82.9deg); }
  8.3% { transform: rotate(-92.2deg); }
  12.5% { transform: rotate(-109.2deg); }
  20.8% { transform: rotate(-155.1deg); }
  25% { transform: rotate(-165.8deg); }
  29.2% { transform: rotate(-158.1deg); }
  41.7% { transform: rotate(-85.8deg); }
  45.8% { transform: rotate(-69.8deg); }
  50% { transform: rotate(-80.1deg); }
  62.5% { transform: rotate(-153.6deg); }
  66.7% { transform: rotate(-165.5deg); }
  70.8% { transform: rotate(-159.3deg); }
  79.2% { transform: rotate(-113.6deg); }
  83.3% { transform: rotate(-87.7deg); }
  87.5% { transform: rotate(-71deg); }
  95.8% { transform: rotate(-77.5deg); }
  100% { transform: none; }
}
@keyframes la-person-cycling-fx-wind-a {
  0% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: linear; }
  32% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  32.1% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: steps(1, end); }
  48% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: linear; }
  68% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; }
}
@keyframes la-person-cycling-fx-wind-b {
  0% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: linear; }
  43% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  43.1% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: steps(1, end); }
  59% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: linear; }
  79% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  79.1%, 100% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; }
}
@keyframes la-person-cycling-fx-wind-c {
  0% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: linear; }
  53% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  53.1% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: steps(1, end); }
  70% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; animation-timing-function: linear; }
  90% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0.55; }
}
@media (prefers-reduced-motion: reduce) { .la-person-cycling .la-person-cycling__fx-back, .la-person-cycling .la-person-cycling__fx-front, .la-person-cycling .la-person-cycling__joined, .la-person-cycling .la-person-cycling__fx-limb, .la-person-cycling .la-person-cycling__thigh, .la-person-cycling .la-person-cycling__shin, .la-person-cycling .la-person-cycling__fx-wind-a, .la-person-cycling .la-person-cycling__fx-wind-b, .la-person-cycling .la-person-cycling__fx-wind-c { animation: none !important; } }
`

export function PersonCyclingIcon({ size = 24, animate, className, ...props }: PersonCyclingIconProps) {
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
      className={`la-person-cycling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-person-cycling__joined" d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" />
      <circle cx="16" cy="5" r="1" fill="currentColor" />
      <circle cx="18.5" cy="17.5" r="3.5" />
      <circle cx="5.5" cy="17.5" r="3.5" />
      <g className="la-person-cycling__fx-limb">
        <path className="la-person-cycling__fx-limb-s" d="M9.408 11.408a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" />
        <g className="la-person-cycling__thigh">
          <path className="la-person-cycling__fx-limb-s" d="M9.408 11.408L11.414 13.414A2 2 0 0 1 11.848 14.063" />
          <path className="la-person-cycling__fx-limb-s la-person-cycling__shin" d="M12 17.5V14.828A2 2 0 0 0 11.848 14.063" />
        </g>
      </g>
      <path className="la-person-cycling__fx-wind-a" d="M10 6H3" pathLength={1} />
      <path className="la-person-cycling__fx-wind-b" d="M10 2H1.5" pathLength={1} />
      <path className="la-person-cycling__fx-wind-c" d="M6.5 10H1.5" pathLength={1} />
      <path className="la-person-cycling__fx-back" strokeWidth={1.7} strokeLinecap="butt" d="M5.5 14.5v6" />
      <path className="la-person-cycling__fx-front" strokeWidth={1.7} strokeLinecap="butt" d="M18.5 14.5v6" />
    </svg>
  )
}

export default PersonCyclingIcon
