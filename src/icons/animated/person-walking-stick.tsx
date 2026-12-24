import type { SVGProps } from 'react'

export interface PersonWalkingStickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Walking with a stick: the stick is planted and the figure strides past it, then it is lifted, swung forward and planted
// again with the next step.
// Lucide joins the torso with one leg and both arms with each other, so while it walks they are swapped for exact stand-ins split at the
// joints; the feet and the tip of the stick are computed to stay on the ground.
const css = `
.la-person-walking-stick .la-person-walking-stick__fx-limb { opacity: 0; }
.la-person-walking-stick .la-person-walking-stick__thigh-a, .la-person-walking-stick .la-person-walking-stick__thigh-b { transform-box: view-box; transform-origin: 9.494px 13.414px; }
.la-person-walking-stick .la-person-walking-stick__shin-a { transform-box: view-box; transform-origin: 12.938px 16.407px; }
.la-person-walking-stick .la-person-walking-stick__shin-b { transform-box: view-box; transform-origin: 6.909px 18.93px; }
.la-person-walking-stick .la-person-walking-stick__arm-b { transform-box: view-box; transform-origin: 10.6px 8px; }
.la-person-walking-stick .la-person-walking-stick__fore-b { transform-box: view-box; transform-origin: 6.771px 9.295px; }
.la-person-walking-stick .la-person-walking-stick__arm-a { transform-box: view-box; transform-origin: 10.6px 8px; }
.la-person-walking-stick .la-person-walking-stick__fore-a { transform-box: view-box; transform-origin: 15.126px 11.843px; }
.la-person-walking-stick .la-person-walking-stick__stick { transform-box: view-box; transform-origin: 19px 13px; }
.la-person-walking-stick:hover .la-person-walking-stick__joined, .la-person-walking-stick.la-on .la-person-walking-stick__joined { animation: la-person-walking-stick-joined 1.05s both; }
.la-person-walking-stick:hover .la-person-walking-stick__fx-limb, .la-person-walking-stick.la-on .la-person-walking-stick__fx-limb { animation: la-person-walking-stick-fx-limb 1.05s both; }
.la-person-walking-stick:hover .la-person-walking-stick__body, .la-person-walking-stick.la-on .la-person-walking-stick__body { animation: la-person-walking-stick-body 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__thigh-a, .la-person-walking-stick.la-on .la-person-walking-stick__thigh-a { animation: la-person-walking-stick-thigh-a 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__shin-a, .la-person-walking-stick.la-on .la-person-walking-stick__shin-a { animation: la-person-walking-stick-shin-a 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__thigh-b, .la-person-walking-stick.la-on .la-person-walking-stick__thigh-b { animation: la-person-walking-stick-thigh-b 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__shin-b, .la-person-walking-stick.la-on .la-person-walking-stick__shin-b { animation: la-person-walking-stick-shin-b 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__arm-b, .la-person-walking-stick.la-on .la-person-walking-stick__arm-b { animation: la-person-walking-stick-arm-b 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__fore-b, .la-person-walking-stick.la-on .la-person-walking-stick__fore-b { animation: la-person-walking-stick-fore-b 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__arm-a, .la-person-walking-stick.la-on .la-person-walking-stick__arm-a { animation: la-person-walking-stick-arm-a 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__fore-a, .la-person-walking-stick.la-on .la-person-walking-stick__fore-a { animation: la-person-walking-stick-fore-a 1.05s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__stick, .la-person-walking-stick.la-on .la-person-walking-stick__stick { animation: la-person-walking-stick-stick 1.05s linear both; }
@keyframes la-person-walking-stick-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .095% { opacity: 0; animation-timing-function: steps(1, end); }
  98.095%, 100% { opacity: 1; }
}
@keyframes la-person-walking-stick-fx-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .095% { opacity: 1; animation-timing-function: steps(1, end); }
  98.095%, 100% { opacity: 0; }
}
@keyframes la-person-walking-stick-body {
  0% { transform: none; }
  10% { transform: translateY(-.086px); }
  15.048% { transform: translateY(-.403px); }
  25.048% { transform: translateY(-1.461px); }
  30% { transform: translateY(-1.591px); }
  35.048% { transform: translateY(-1.299px); }
  45.048% { transform: translateY(-.214px); }
  50% { transform: none; }
  55.048% { transform: translateY(-.214px); }
  65.048% { transform: translateY(-1.299px); }
  70% { transform: translateY(-1.591px); }
  75.048% { transform: translateY(-1.461px); }
  85.048% { transform: translateY(-.403px); }
  90% { transform: translateY(-.086px); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-thigh-a {
  0% { transform: none; }
  10% { transform: rotate(-4deg); }
  15.048% { transform: rotate(-.6deg); }
  30% { transform: rotate(32.8deg); }
  40% { transform: rotate(43.4deg); }
  45.048% { transform: rotate(53.3deg); }
  50% { transform: rotate(71.7deg); }
  75.048% { transform: rotate(.6deg); }
  80% { transform: rotate(-7.3deg); }
  90% { transform: rotate(-5.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-shin-a {
  0% { transform: none; }
  15.048% { transform: rotate(22.6deg); }
  30% { transform: rotate(9.1deg); }
  40% { transform: rotate(22deg); }
  45.048% { transform: rotate(20.7deg); }
  50% { transform: rotate(.4deg); }
  55.048% { transform: rotate(26.3deg); }
  60% { transform: rotate(39.4deg); }
  65.048% { transform: rotate(46.8deg); }
  70% { transform: rotate(48.4deg); }
  80% { transform: rotate(35.6deg); }
  90% { transform: rotate(11.2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-thigh-b {
  0% { transform: none; }
  10% { transform: rotate(-5.5deg); }
  15.048% { transform: rotate(-12.5deg); }
  35.048% { transform: rotate(-67.1deg); }
  40% { transform: rotate(-74.8deg); }
  45.048% { transform: rotate(-76.5deg); }
  55.048% { transform: rotate(-71.1deg); }
  75.048% { transform: rotate(-33.3deg); }
  95.048% { transform: rotate(-2.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-shin-b {
  0% { transform: none; }
  10% { transform: rotate(18.6deg); }
  20% { transform: rotate(42.3deg); }
  25.048% { transform: rotate(47.6deg); }
  30% { transform: rotate(46.8deg); }
  40% { transform: rotate(30deg); }
  50% { transform: rotate(-.3deg); }
  55.048% { transform: rotate(19.5deg); }
  60% { transform: rotate(20.8deg); }
  70% { transform: rotate(8.2deg); }
  85.048% { transform: rotate(21.7deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-arm-b {
  0% { transform: none; }
  15.048% { transform: rotate(-4.2deg); }
  40% { transform: rotate(-53.7deg); }
  50% { transform: rotate(-62deg); }
  60% { transform: rotate(-53.7deg); }
  85.048% { transform: rotate(-4.2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-fore-b {
  0% { transform: none; }
  20% { transform: rotate(4.1deg); }
  45.048% { transform: rotate(21.2deg); }
  60% { transform: rotate(19.1deg); }
  90% { transform: rotate(.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-arm-a {
  0% { transform: none; }
  15.048% { transform: rotate(3.1deg); }
  25.048% { transform: rotate(.3deg); }
  30% { transform: rotate(1.7deg); }
  40% { transform: rotate(16.7deg); }
  50% { transform: rotate(22deg); }
  95.048% { transform: rotate(.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-fore-a {
  0% { transform: none; }
  10% { transform: rotate(-3.1deg); }
  15.048% { transform: rotate(-.5deg); }
  20% { transform: rotate(14.7deg); }
  25.048% { transform: rotate(22.1deg); }
  30% { transform: rotate(22.1deg); }
  40% { transform: rotate(-20.7deg); }
  45.048% { transform: rotate(-33.3deg); }
  55.048% { transform: rotate(-47.8deg); }
  60% { transform: rotate(-48.6deg); }
  85.048% { transform: rotate(-21.3deg); }
  95.048% { transform: rotate(-4deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-stick {
  0% { transform: none; }
  10% { transform: rotate(2deg); }
  15.048% { transform: rotate(-.4deg); }
  20% { transform: rotate(-11.4deg); }
  25.048% { transform: rotate(-17.1deg); }
  30% { transform: rotate(-17deg); }
  40% { transform: rotate(13.9deg); }
  45.048% { transform: rotate(24.9deg); }
  55.048% { transform: rotate(39.7deg); }
  60% { transform: rotate(41.4deg); }
  85.048% { transform: rotate(18.2deg); }
  95.048% { transform: rotate(3.2deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-stick .la-person-walking-stick__joined, .la-person-walking-stick .la-person-walking-stick__fx-limb, .la-person-walking-stick .la-person-walking-stick__body, .la-person-walking-stick .la-person-walking-stick__thigh-a, .la-person-walking-stick .la-person-walking-stick__shin-a, .la-person-walking-stick .la-person-walking-stick__thigh-b, .la-person-walking-stick .la-person-walking-stick__shin-b, .la-person-walking-stick .la-person-walking-stick__arm-b, .la-person-walking-stick .la-person-walking-stick__fore-b, .la-person-walking-stick .la-person-walking-stick__arm-a, .la-person-walking-stick .la-person-walking-stick__fore-a, .la-person-walking-stick .la-person-walking-stick__stick { animation: none !important; } }
`

export function PersonWalkingStickIcon({ size = 24, animate, className, ...props }: PersonWalkingStickIconProps) {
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
      className={`la-person-walking-stick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-walking-stick__body">
        <g className="la-person-walking-stick__joined">
          <path d="m15 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L11 8" />
          <path d="M19 21v-9" />
          <path d="m4 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" />
          <path d="m5 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 9.385 8h2.379a2 2 0 0 1 1.789 1.106l1.036 2.071a2 2 0 0 0 1.303 1.046L19 13" />
        </g>
        <circle cx="12" cy="4" r="1" fill="currentColor" />
        <g className="la-person-walking-stick__fx-limb">
          <path className="la-person-walking-stick__fx-limb-s" d="M9.494 13.414A2 2 0 0 1 9.517 12.13L11 8" />
          <g className="la-person-walking-stick__thigh-a">
            <path className="la-person-walking-stick__fx-limb-s" d="M12.938 16.407A2 2 0 0 0 12.532 16.031L10.257 14.447A2 2 0 0 1 9.494 13.414" />
            <path className="la-person-walking-stick__fx-limb-s la-person-walking-stick__shin-a" d="M15 21L13.226 16.881A2 2 0 0 0 12.938 16.407" />
          </g>
          <g className="la-person-walking-stick__thigh-b">
            <path className="la-person-walking-stick__fx-limb-s" d="M6.909 18.93A2 2 0 0 0 7.217 18.349L7.659 17.024" />
            <path className="la-person-walking-stick__fx-limb-s la-person-walking-stick__shin-b" d="M4 21L6.429 19.38A2 2 0 0 0 6.909 18.93" />
          </g>
          <g className="la-person-walking-stick__arm-b">
            <path className="la-person-walking-stick__fx-limb-s" d="M10.6 8L9.385 8A2 2 0 0 0 8.642 8.143L7.206 8.718A2 2 0 0 0 6.771 9.295" />
            <path className="la-person-walking-stick__fx-limb-s la-person-walking-stick__fore-b" d="M5 12L6.16 9.68A2 2 0 0 1 6.771 9.295" />
          </g>
          <g className="la-person-walking-stick__arm-a">
            <path className="la-person-walking-stick__fx-limb-s" d="M10.6 8L11.764 8A2 2 0 0 1 13.553 9.106L14.589 11.177A2 2 0 0 0 15.126 11.843" />
            <g className="la-person-walking-stick__fore-a">
              <path className="la-person-walking-stick__fx-limb-s" d="M19 13L15.892 12.223A2 2 0 0 1 15.126 11.843" />
              <path className="la-person-walking-stick__fx-limb-s la-person-walking-stick__stick" d="M19 21v-9" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonWalkingStickIcon
