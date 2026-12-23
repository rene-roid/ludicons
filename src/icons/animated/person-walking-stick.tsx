import type { SVGProps } from 'react'

export interface PersonWalkingStickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hikes: the figure strides past its planted staff, pushing off it, then swings the staff up high and thrusts it back
// into the ground ahead.
// Lucide joins the torso with one leg and both arms with each other, so while they move they are swapped for exact
// stand-ins split at the shoulder, elbows, hip and knees (the back leg, drawn as a stub, grows up to the hip); the
// originals come back on the last frame. Poses are computed so the standing foot always stays on the ground.
const css = `
.la-person-walking-stick .la-person-walking-stick__fx-limb { opacity: 0; }
.la-person-walking-stick .la-person-walking-stick__leg-a { transform-box: view-box; transform-origin: 9.494px 13.414px; }
.la-person-walking-stick .la-person-walking-stick__shin-a { transform-box: view-box; transform-origin: 12.938px 16.407px; }
.la-person-walking-stick .la-person-walking-stick__leg-b { transform-box: view-box; transform-origin: 9.494px 13.414px; }
.la-person-walking-stick .la-person-walking-stick__shin-b { transform-box: view-box; transform-origin: 6.909px 18.93px; }
.la-person-walking-stick .la-person-walking-stick__stick { transform-box: view-box; transform-origin: 19px 13px; }
.la-person-walking-stick .la-person-walking-stick__arm-a { transform-box: view-box; transform-origin: 11px 8px; }
.la-person-walking-stick .la-person-walking-stick__hand-a { transform-box: view-box; transform-origin: 15.126px 11.843px; }
.la-person-walking-stick .la-person-walking-stick__arm-b { transform-box: view-box; transform-origin: 11px 8px; }
.la-person-walking-stick .la-person-walking-stick__hand-b { transform-box: view-box; transform-origin: 6.595px 9.103px; }
.la-person-walking-stick .la-person-walking-stick__fx-thigh { opacity: 0; }
.la-person-walking-stick:hover .la-person-walking-stick__fx-limb, .la-person-walking-stick.la-on .la-person-walking-stick__fx-limb { animation: la-person-walking-stick-show 1.2s both; }
.la-person-walking-stick:hover .la-person-walking-stick__joined, .la-person-walking-stick.la-on .la-person-walking-stick__joined { animation: la-person-walking-stick-hide 1.2s both; }
.la-person-walking-stick:hover .la-person-walking-stick__body, .la-person-walking-stick.la-on .la-person-walking-stick__body { animation: la-person-walking-stick-body 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__leg-a, .la-person-walking-stick.la-on .la-person-walking-stick__leg-a { animation: la-person-walking-stick-leg-a 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__shin-a, .la-person-walking-stick.la-on .la-person-walking-stick__shin-a { animation: la-person-walking-stick-shin-a 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__leg-b, .la-person-walking-stick.la-on .la-person-walking-stick__leg-b { animation: la-person-walking-stick-leg-b 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__shin-b, .la-person-walking-stick.la-on .la-person-walking-stick__shin-b { animation: la-person-walking-stick-shin-b 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__stick, .la-person-walking-stick.la-on .la-person-walking-stick__stick { animation: la-person-walking-stick-stick 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__arm-a, .la-person-walking-stick.la-on .la-person-walking-stick__arm-a { animation: la-person-walking-stick-arm-a 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__hand-a, .la-person-walking-stick.la-on .la-person-walking-stick__hand-a { animation: la-person-walking-stick-hand-a 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__arm-b, .la-person-walking-stick.la-on .la-person-walking-stick__arm-b { animation: la-person-walking-stick-arm-b 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__hand-b, .la-person-walking-stick.la-on .la-person-walking-stick__hand-b { animation: la-person-walking-stick-hand-b 1.2s linear both; }
.la-person-walking-stick:hover .la-person-walking-stick__fx-thigh, .la-person-walking-stick.la-on .la-person-walking-stick__fx-thigh { animation: la-person-walking-stick-thigh 1.2s linear both; }
@keyframes la-person-walking-stick-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-walking-stick-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-walking-stick-body {
  0% { transform: none; }
  8.333% { transform: translate(0px, -.35px); }
  25% { transform: translate(0px, -1.54px); }
  29.167% { transform: translate(0px, -1.69px); }
  33.333% { transform: translate(0px, -1.72px); }
  37.5% { transform: translate(0px, -1.52px); }
  39.583% { transform: translate(0px, -1.29px); }
  47.917% { transform: translate(0px, .23px); }
  50% { transform: translate(0px, .33px); }
  54.167% { transform: translate(0px, -.08px); }
  60.417% { transform: translate(0px, -.96px); }
  64.583% { transform: translate(0px, -1.42px); }
  68.75% { transform: translate(0px, -1.69px); }
  75% { transform: translate(0px, -1.81px); }
  81.25% { transform: translate(0px, -1.54px); }
  93.75% { transform: translate(0px, -.39px); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-leg-a {
  0% { transform: none; }
  6.25% { transform: rotate(3deg); }
  12.5% { transform: rotate(7.7deg); }
  18.75% { transform: rotate(14.2deg); }
  25% { transform: rotate(22.8deg); }
  31.25% { transform: rotate(32.7deg); }
  33.333% { transform: rotate(37.1deg); }
  41.667% { transform: rotate(60.1deg); }
  45.833% { transform: rotate(70deg); }
  47.917% { transform: rotate(73deg); }
  50% { transform: rotate(74.1deg); }
  52.083% { transform: rotate(72.4deg); }
  54.167% { transform: rotate(67.7deg); }
  62.5% { transform: rotate(38.7deg); }
  70.833% { transform: rotate(12.3deg); }
  75% { transform: rotate(1.2deg); }
  77.083% { transform: rotate(-2.4deg); }
  79.167% { transform: rotate(-4.5deg); }
  83.333% { transform: rotate(-4.8deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-shin-a {
  0% { transform: none; }
  6.25% { transform: rotate(-1.4deg); }
  12.5% { transform: rotate(-1.4deg); }
  31.25% { transform: rotate(3.2deg); }
  43.75% { transform: rotate(-.2deg); }
  47.917% { transform: rotate(1.8deg); }
  50% { transform: rotate(4.6deg); }
  52.083% { transform: rotate(10deg); }
  54.167% { transform: rotate(18.4deg); }
  60.417% { transform: rotate(48.9deg); }
  62.5% { transform: rotate(57.3deg); }
  64.583% { transform: rotate(63deg); }
  66.667% { transform: rotate(64.8deg); }
  68.75% { transform: rotate(63.4deg); }
  70.833% { transform: rotate(59.7deg); }
  79.167% { transform: rotate(37.1deg); }
  89.583% { transform: rotate(13deg); }
  95.833% { transform: rotate(3.1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-leg-b {
  0% { transform: none; }
  2.083% { transform: rotate(-.4deg); }
  6.25% { transform: rotate(-3.6deg); }
  12.5% { transform: rotate(-13.4deg); }
  25% { transform: rotate(-42.5deg); }
  35.417% { transform: rotate(-73.8deg); }
  37.5% { transform: rotate(-77.7deg); }
  39.583% { transform: rotate(-79.1deg); }
  45.833% { transform: rotate(-77deg); }
  50% { transform: rotate(-74.1deg); }
  54.167% { transform: rotate(-69.7deg); }
  70.833% { transform: rotate(-41.2deg); }
  81.25% { transform: rotate(-19.5deg); }
  85.417% { transform: rotate(-12deg); }
  89.583% { transform: rotate(-6.3deg); }
  93.75% { transform: rotate(-2.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-shin-b {
  0% { transform: none; }
  4.167% { transform: rotate(5.2deg); }
  8.333% { transform: rotate(13.5deg); }
  12.5% { transform: rotate(24.5deg); }
  20.833% { transform: rotate(49.7deg); }
  22.917% { transform: rotate(55.1deg); }
  25% { transform: rotate(59deg); }
  27.083% { transform: rotate(60.2deg); }
  29.167% { transform: rotate(58.9deg); }
  31.25% { transform: rotate(55.3deg); }
  33.333% { transform: rotate(49.8deg); }
  39.583% { transform: rotate(28deg); }
  45.833% { transform: rotate(4.7deg); }
  47.917% { transform: rotate(-1.3deg); }
  50% { transform: rotate(-4.6deg); }
  56.25% { transform: rotate(-6deg); }
  70.833% { transform: rotate(-1.4deg); }
  83.333% { transform: rotate(-4.5deg); }
  89.583% { transform: rotate(-4.7deg); }
  95.833% { transform: rotate(-2.7deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-stick {
  0% { transform: none; }
  4.167% { transform: rotate(-2.2deg); }
  8.333% { transform: rotate(-6.7deg); }
  10.417% { transform: rotate(-10.8deg); }
  12.5% { transform: rotate(-17deg); }
  27.083% { transform: rotate(-22deg); }
  35.417% { transform: rotate(-23.1deg); }
  37.5% { transform: rotate(-17.6deg); }
  39.583% { transform: rotate(-6.7deg); }
  41.667% { transform: rotate(1.7deg); }
  45.833% { transform: rotate(16.8deg); }
  47.917% { transform: rotate(23.2deg); }
  52.083% { transform: rotate(26.6deg); }
  54.167% { transform: rotate(32.5deg); }
  58.333% { transform: rotate(49deg); }
  60.417% { transform: rotate(56deg); }
  62.5% { transform: rotate(60.4deg); }
  64.583% { transform: rotate(61.8deg); }
  66.667% { transform: rotate(60.2deg); }
  70.833% { transform: rotate(51deg); }
  72.917% { transform: rotate(44.5deg); }
  77.083% { transform: rotate(27.6deg); }
  79.167% { transform: rotate(17.2deg); }
  81.25% { transform: rotate(4.9deg); }
  83.333% { transform: rotate(-10.5deg); }
  85.417% { transform: rotate(-35.5deg); }
  89.583% { transform: rotate(-29deg); }
  91.667% { transform: rotate(-18deg); }
  93.75% { transform: rotate(-11deg); }
  95.833% { transform: rotate(-6.1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-arm-a {
  0% { transform: none; }
  8.333% { transform: rotate(-2.4deg); }
  12.5% { transform: rotate(-7.5deg); }
  27.083% { transform: rotate(-1.5deg); }
  35.417% { transform: rotate(-.1deg); }
  37.5% { transform: rotate(3.4deg); }
  39.583% { transform: rotate(9.8deg); }
  41.667% { transform: rotate(13.4deg); }
  45.833% { transform: rotate(17.1deg); }
  50% { transform: rotate(17.7deg); }
  54.167% { transform: rotate(16.3deg); }
  56.25% { transform: rotate(13.5deg); }
  58.333% { transform: rotate(8.8deg); }
  62.5% { transform: rotate(-2.7deg); }
  64.583% { transform: rotate(-6.8deg); }
  66.667% { transform: rotate(-8.4deg); }
  70.833% { transform: rotate(-5.7deg); }
  77.083% { transform: rotate(3.9deg); }
  81.25% { transform: rotate(7.9deg); }
  83.333% { transform: rotate(6.5deg); }
  85.417% { transform: rotate(-3.6deg); }
  89.583% { transform: rotate(-5.9deg); }
  91.667% { transform: rotate(-2.2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-hand-a {
  0% { transform: none; }
  4.167% { transform: rotate(3.7deg); }
  8.333% { transform: rotate(10.5deg); }
  10.417% { transform: rotate(16.7deg); }
  12.5% { transform: rotate(26.3deg); }
  35.417% { transform: rotate(26.3deg); }
  37.5% { transform: rotate(17.5deg); }
  39.583% { transform: rotate(.3deg); }
  41.667% { transform: rotate(-11.5deg); }
  43.75% { transform: rotate(-21.4deg); }
  45.833% { transform: rotate(-29.5deg); }
  47.917% { transform: rotate(-35.8deg); }
  52.083% { transform: rotate(-38.7deg); }
  58.333% { transform: rotate(-56.1deg); }
  60.417% { transform: rotate(-59.1deg); }
  62.5% { transform: rotate(-59.8deg); }
  68.75% { transform: rotate(-56.1deg); }
  72.917% { transform: rotate(-52.3deg); }
  75% { transform: rotate(-49.1deg); }
  77.083% { transform: rotate(-44.2deg); }
  79.167% { transform: rotate(-37.1deg); }
  81.25% { transform: rotate(-26.5deg); }
  83.333% { transform: rotate(-9.7deg); }
  85.417% { transform: rotate(26.3deg); }
  89.583% { transform: rotate(26.3deg); }
  91.667% { transform: rotate(14.1deg); }
  93.75% { transform: rotate(8.4deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-arm-b {
  0% { transform: none; }
  4.167% { transform: rotate(-1.4deg); }
  8.333% { transform: rotate(-5.3deg); }
  12.5% { transform: rotate(-11.8deg); }
  16.667% { transform: rotate(-20.8deg); }
  20.833% { transform: rotate(-32.1deg); }
  33.333% { transform: rotate(-70.6deg); }
  43.75% { transform: rotate(-111.3deg); }
  45.833% { transform: rotate(-117.4deg); }
  47.917% { transform: rotate(-121.5deg); }
  50% { transform: rotate(-123deg); }
  52.083% { transform: rotate(-121.5deg); }
  54.167% { transform: rotate(-117.4deg); }
  56.25% { transform: rotate(-111.3deg); }
  66.667% { transform: rotate(-70.6deg); }
  79.167% { transform: rotate(-32.1deg); }
  83.333% { transform: rotate(-20.8deg); }
  87.5% { transform: rotate(-11.8deg); }
  91.667% { transform: rotate(-5.3deg); }
  95.833% { transform: rotate(-1.4deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-hand-b {
  0% { transform: none; }
  6.25% { transform: rotate(2deg); }
  12.5% { transform: rotate(7.6deg); }
  16.667% { transform: rotate(13.1deg); }
  27.083% { transform: rotate(30.1deg); }
  31.25% { transform: rotate(34.9deg); }
  33.333% { transform: rotate(35.7deg); }
  37.5% { transform: rotate(33.7deg); }
  45.833% { transform: rotate(23.4deg); }
  50% { transform: rotate(20.8deg); }
  54.167% { transform: rotate(23.4deg); }
  62.5% { transform: rotate(33.7deg); }
  66.667% { transform: rotate(35.7deg); }
  70.833% { transform: rotate(32.9deg); }
  83.333% { transform: rotate(13.1deg); }
  89.583% { transform: rotate(5.3deg); }
  95.833% { transform: rotate(.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-thigh {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  .5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; }
  7%, 92% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  99.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-stick .la-person-walking-stick__fx-limb, .la-person-walking-stick .la-person-walking-stick__joined, .la-person-walking-stick .la-person-walking-stick__body, .la-person-walking-stick .la-person-walking-stick__leg-a, .la-person-walking-stick .la-person-walking-stick__shin-a, .la-person-walking-stick .la-person-walking-stick__leg-b, .la-person-walking-stick .la-person-walking-stick__shin-b, .la-person-walking-stick .la-person-walking-stick__stick, .la-person-walking-stick .la-person-walking-stick__arm-a, .la-person-walking-stick .la-person-walking-stick__hand-a, .la-person-walking-stick .la-person-walking-stick__arm-b, .la-person-walking-stick .la-person-walking-stick__hand-b, .la-person-walking-stick .la-person-walking-stick__fx-thigh { animation: none !important; } }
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
        <path className="la-person-walking-stick__joined" d="m15 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L11 8" />
        <path className="la-person-walking-stick__joined" d="m4 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" />
        <g className="la-person-walking-stick__leg-a">
          <path className="la-person-walking-stick__fx-limb" d="M12.938 16.407A2 2 0 0 0 12.532 16.031L10.257 14.447A2 2 0 0 1 9.494 13.414" />
          <g className="la-person-walking-stick__shin-a"><path className="la-person-walking-stick__fx-limb" d="M15 21L13.226 16.881A2 2 0 0 0 12.938 16.407" /></g>
        </g>
        <g className="la-person-walking-stick__leg-b">
          <path className="la-person-walking-stick__fx-limb" d="M6.909 18.93A2 2 0 0 0 7.217 18.349L7.659 17.024" />
          <path className="la-person-walking-stick__fx-thigh" pathLength={1} d="M7.659 17.024L9.494 13.414" />
          <g className="la-person-walking-stick__shin-b"><path className="la-person-walking-stick__fx-limb" d="M4 21L6.429 19.38A2 2 0 0 0 6.909 18.93" /></g>
        </g>
        <g>
          <circle cx="12" cy="4" r="1" fill="currentColor" />
          <path className="la-person-walking-stick__joined" d="M19 21v-9" />
          <path className="la-person-walking-stick__joined" d="m5 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 9.385 8h2.379a2 2 0 0 1 1.789 1.106l1.036 2.071a2 2 0 0 0 1.303 1.046L19 13" />
          <path className="la-person-walking-stick__fx-limb" d="M9.494 13.414A2 2 0 0 1 9.517 12.13L11 8" />
          <g className="la-person-walking-stick__arm-b">
            <path className="la-person-walking-stick__fx-limb" d="M6.595 9.103A2 2 0 0 1 7.206 8.718L8.642 8.143A2 2 0 0 1 9.385 8L11 8" />
            <g className="la-person-walking-stick__hand-b"><path className="la-person-walking-stick__fx-limb" d="M5 12L6.16 9.68A2 2 0 0 1 6.595 9.103" /></g>
          </g>
          <g className="la-person-walking-stick__arm-a">
            <path className="la-person-walking-stick__fx-limb" d="M11 8L11.764 8A2 2 0 0 1 13.553 9.106L14.589 11.177A2 2 0 0 0 15.126 11.843" />
            <g className="la-person-walking-stick__hand-a">
              <path className="la-person-walking-stick__fx-limb" d="M15.126 11.843A2 2 0 0 0 15.892 12.223L19 13" />
              <g className="la-person-walking-stick__stick"><path className="la-person-walking-stick__fx-limb" d="M19 21v-9" /></g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonWalkingStickIcon
