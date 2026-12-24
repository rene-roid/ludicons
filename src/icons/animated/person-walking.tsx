import type { SVGProps } from 'react'

export interface PersonWalkingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Walking: one long step and then the other, on the spot, the arms swinging against the legs, and it ends back in its stride.
// Lucide joins the torso with one leg and both arms with each other, so while it walks they are swapped for exact stand-ins split at the
// joints; the feet are computed to stay on the ground.
const css = `
.la-person-walking .la-person-walking__fx-limb { opacity: 0; }
.la-person-walking .la-person-walking__thigh-a, .la-person-walking .la-person-walking__thigh-b { transform-box: view-box; transform-origin: 11.494px 13.414px; }
.la-person-walking .la-person-walking__shin-a { transform-box: view-box; transform-origin: 14.938px 16.407px; }
.la-person-walking .la-person-walking__shin-b { transform-box: view-box; transform-origin: 8.909px 18.93px; }
.la-person-walking .la-person-walking__arm-b { transform-box: view-box; transform-origin: 12.4px 8px; }
.la-person-walking .la-person-walking__fore-b { transform-box: view-box; transform-origin: 8.771px 9.295px; }
.la-person-walking .la-person-walking__arm-a { transform-box: view-box; transform-origin: 12.4px 8px; }
.la-person-walking .la-person-walking__fore-a { transform-box: view-box; transform-origin: 16.125px 10.892px; }
.la-person-walking:hover .la-person-walking__joined, .la-person-walking.la-on .la-person-walking__joined { animation: la-person-walking-joined 1s both; }
.la-person-walking:hover .la-person-walking__fx-limb, .la-person-walking.la-on .la-person-walking__fx-limb { animation: la-person-walking-fx-limb 1s both; }
.la-person-walking:hover .la-person-walking__body, .la-person-walking.la-on .la-person-walking__body { animation: la-person-walking-body 1s linear both; }
.la-person-walking:hover .la-person-walking__thigh-a, .la-person-walking.la-on .la-person-walking__thigh-a { animation: la-person-walking-thigh-a 1s linear both; }
.la-person-walking:hover .la-person-walking__shin-a, .la-person-walking.la-on .la-person-walking__shin-a { animation: la-person-walking-shin-a 1s linear both; }
.la-person-walking:hover .la-person-walking__thigh-b, .la-person-walking.la-on .la-person-walking__thigh-b { animation: la-person-walking-thigh-b 1s linear both; }
.la-person-walking:hover .la-person-walking__shin-b, .la-person-walking.la-on .la-person-walking__shin-b { animation: la-person-walking-shin-b 1s linear both; }
.la-person-walking:hover .la-person-walking__arm-b, .la-person-walking.la-on .la-person-walking__arm-b { animation: la-person-walking-arm-b 1s linear both; }
.la-person-walking:hover .la-person-walking__fore-b, .la-person-walking.la-on .la-person-walking__fore-b { animation: la-person-walking-fore-b 1s linear both; }
.la-person-walking:hover .la-person-walking__arm-a, .la-person-walking.la-on .la-person-walking__arm-a { animation: la-person-walking-arm-a 1s linear both; }
.la-person-walking:hover .la-person-walking__fore-a, .la-person-walking.la-on .la-person-walking__fore-a { animation: la-person-walking-fore-a 1s linear both; }
@keyframes la-person-walking-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-person-walking-fx-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-person-walking-body {
  0% { transform: none; }
  10% { transform: translateY(-.086px); }
  15% { transform: translateY(-.403px); }
  25% { transform: translateY(-1.461px); }
  30% { transform: translateY(-1.591px); }
  35% { transform: translateY(-1.299px); }
  45% { transform: translateY(-.214px); }
  50% { transform: none; }
  55% { transform: translateY(-.214px); }
  65% { transform: translateY(-1.299px); }
  70% { transform: translateY(-1.591px); }
  75% { transform: translateY(-1.461px); }
  85% { transform: translateY(-.403px); }
  90% { transform: translateY(-.086px); }
  100% { transform: none; }
}
@keyframes la-person-walking-thigh-a {
  0% { transform: none; }
  10% { transform: rotate(-4deg); }
  15% { transform: rotate(-.6deg); }
  30% { transform: rotate(32.8deg); }
  40% { transform: rotate(43.4deg); }
  45% { transform: rotate(53.3deg); }
  50% { transform: rotate(71.7deg); }
  75% { transform: rotate(.6deg); }
  80% { transform: rotate(-7.3deg); }
  90% { transform: rotate(-5.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-shin-a {
  0% { transform: none; }
  15% { transform: rotate(22.6deg); }
  30% { transform: rotate(9.1deg); }
  40% { transform: rotate(22deg); }
  45% { transform: rotate(20.7deg); }
  50% { transform: rotate(.4deg); }
  55% { transform: rotate(26.3deg); }
  60% { transform: rotate(39.4deg); }
  65% { transform: rotate(46.8deg); }
  70% { transform: rotate(48.4deg); }
  80% { transform: rotate(35.6deg); }
  90% { transform: rotate(11.2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-thigh-b {
  0% { transform: none; }
  10% { transform: rotate(-5.5deg); }
  15% { transform: rotate(-12.5deg); }
  35% { transform: rotate(-67.1deg); }
  40% { transform: rotate(-74.8deg); }
  45% { transform: rotate(-76.5deg); }
  55% { transform: rotate(-71.1deg); }
  75% { transform: rotate(-33.3deg); }
  95% { transform: rotate(-2.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-shin-b {
  0% { transform: none; }
  10% { transform: rotate(18.6deg); }
  20% { transform: rotate(42.3deg); }
  25% { transform: rotate(47.6deg); }
  30% { transform: rotate(46.8deg); }
  40% { transform: rotate(30deg); }
  50% { transform: rotate(-.3deg); }
  55% { transform: rotate(19.5deg); }
  60% { transform: rotate(20.8deg); }
  70% { transform: rotate(8.2deg); }
  85% { transform: rotate(21.7deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-arm-b {
  0% { transform: none; }
  10% { transform: rotate(-1.4deg); }
  15% { transform: rotate(-7deg); }
  25% { transform: rotate(-36.7deg); }
  40% { transform: rotate(-90.2deg); }
  45% { transform: rotate(-100.5deg); }
  50% { transform: rotate(-104.1deg); }
  55% { transform: rotate(-100.5deg); }
  60% { transform: rotate(-90.2deg); }
  80% { transform: rotate(-19.6deg); }
  85% { transform: rotate(-7deg); }
  95% { transform: rotate(-.1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-fore-b {
  0% { transform: none; }
  15% { transform: rotate(2.3deg); }
  45% { transform: rotate(32.5deg); }
  60% { transform: rotate(29.1deg); }
  85% { transform: rotate(2.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-arm-a {
  0% { transform: none; }
  10% { transform: rotate(1.4deg); }
  15% { transform: rotate(7deg); }
  25% { transform: rotate(36.7deg); }
  40% { transform: rotate(90.2deg); }
  45% { transform: rotate(100.5deg); }
  50% { transform: rotate(104.1deg); }
  55% { transform: rotate(100.5deg); }
  60% { transform: rotate(90.2deg); }
  80% { transform: rotate(19.6deg); }
  85% { transform: rotate(7deg); }
  95% { transform: rotate(.1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-fore-a {
  0% { transform: none; }
  15% { transform: rotate(-2.3deg); }
  45% { transform: rotate(-32.5deg); }
  60% { transform: rotate(-29.1deg); }
  85% { transform: rotate(-2.3deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking .la-person-walking__joined, .la-person-walking .la-person-walking__fx-limb, .la-person-walking .la-person-walking__body, .la-person-walking .la-person-walking__thigh-a, .la-person-walking .la-person-walking__shin-a, .la-person-walking .la-person-walking__thigh-b, .la-person-walking .la-person-walking__shin-b, .la-person-walking .la-person-walking__arm-b, .la-person-walking .la-person-walking__fore-b, .la-person-walking .la-person-walking__arm-a, .la-person-walking .la-person-walking__fore-a { animation: none !important; } }
`

export function PersonWalkingIcon({ size = 24, animate, className, ...props }: PersonWalkingIconProps) {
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
      className={`la-person-walking${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-walking__body">
        <g className="la-person-walking__joined">
          <path d="m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8" />
          <path d="m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" />
          <path d="m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12" />
        </g>
        <circle cx="14" cy="4" r="1" fill="currentColor" />
        <g className="la-person-walking__fx-limb">
          <path className="la-person-walking__fx-limb-s" d="M11.494 13.414A2 2 0 0 1 11.517 12.13L13 8" />
          <g className="la-person-walking__thigh-a">
            <path className="la-person-walking__fx-limb-s" d="M14.938 16.407A2 2 0 0 0 14.532 16.031L12.257 14.447A2 2 0 0 1 11.494 13.414" />
            <path className="la-person-walking__fx-limb-s la-person-walking__shin-a" d="M17 21L15.226 16.881A2 2 0 0 0 14.938 16.407" />
          </g>
          <g className="la-person-walking__thigh-b">
            <path className="la-person-walking__fx-limb-s" d="M8.909 18.93A2 2 0 0 0 9.217 18.349L9.659 17.024" />
            <path className="la-person-walking__fx-limb-s la-person-walking__shin-b" d="M6 21L8.429 19.38A2 2 0 0 0 8.909 18.93" />
          </g>
          <g className="la-person-walking__arm-b">
            <path className="la-person-walking__fx-limb-s" d="M12.4 8L11.385 8A2 2 0 0 0 10.642 8.143L9.206 8.718A2 2 0 0 0 8.771 9.295" />
            <path className="la-person-walking__fx-limb-s la-person-walking__fore-b" d="M7 12L8.16 9.68A2 2 0 0 1 8.771 9.295" />
          </g>
          <g className="la-person-walking__arm-a">
            <path className="la-person-walking__fx-limb-s" d="M12.4 8L13.559 8A2 2 0 0 1 15.456 9.367L15.738 10.214A2 2 0 0 0 16.125 10.892" />
            <path className="la-person-walking__fx-limb-s la-person-walking__fore-a" d="M18 12L16.741 11.37A2 2 0 0 1 16.125 10.892" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonWalkingIcon
