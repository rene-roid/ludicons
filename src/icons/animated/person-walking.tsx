import type { SVGProps } from 'react'

export interface PersonWalkingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Walks: one full stride on the spot, both steps, arms swinging against the legs and the body rising over each standing
// leg. The front foot is drawn back under the body while the back leg folds, swings through and lands ahead.
// Lucide joins the torso with one leg and both arms with each other, so while they move they are swapped for exact
// stand-ins split at the shoulder, elbows, hip and knees (the back leg, drawn as a stub, grows up to the hip); the
// originals come back on the last frame. Poses are computed so the standing foot always stays on the ground.
const css = `
.la-person-walking .la-person-walking__fx-limb { opacity: 0; }
.la-person-walking .la-person-walking__leg-a { transform-box: view-box; transform-origin: 11.494px 13.414px; }
.la-person-walking .la-person-walking__shin-a { transform-box: view-box; transform-origin: 14.938px 16.407px; }
.la-person-walking .la-person-walking__leg-b { transform-box: view-box; transform-origin: 11.494px 13.414px; }
.la-person-walking .la-person-walking__shin-b { transform-box: view-box; transform-origin: 8.909px 18.93px; }
.la-person-walking .la-person-walking__arm-a { transform-box: view-box; transform-origin: 13px 8px; }
.la-person-walking .la-person-walking__hand-a { transform-box: view-box; transform-origin: 16.125px 10.892px; }
.la-person-walking .la-person-walking__arm-b { transform-box: view-box; transform-origin: 13px 8px; }
.la-person-walking .la-person-walking__hand-b { transform-box: view-box; transform-origin: 8.595px 9.103px; }
.la-person-walking .la-person-walking__fx-thigh { opacity: 0; }
.la-person-walking:hover .la-person-walking__fx-limb, .la-person-walking.la-on .la-person-walking__fx-limb { animation: la-person-walking-show 1.1s both; }
.la-person-walking:hover .la-person-walking__joined, .la-person-walking.la-on .la-person-walking__joined { animation: la-person-walking-hide 1.1s both; }
.la-person-walking:hover .la-person-walking__body, .la-person-walking.la-on .la-person-walking__body { animation: la-person-walking-body 1.1s linear both; }
.la-person-walking:hover .la-person-walking__leg-a, .la-person-walking.la-on .la-person-walking__leg-a { animation: la-person-walking-leg-a 1.1s linear both; }
.la-person-walking:hover .la-person-walking__shin-a, .la-person-walking.la-on .la-person-walking__shin-a { animation: la-person-walking-shin-a 1.1s linear both; }
.la-person-walking:hover .la-person-walking__leg-b, .la-person-walking.la-on .la-person-walking__leg-b { animation: la-person-walking-leg-b 1.1s linear both; }
.la-person-walking:hover .la-person-walking__shin-b, .la-person-walking.la-on .la-person-walking__shin-b { animation: la-person-walking-shin-b 1.1s linear both; }
.la-person-walking:hover .la-person-walking__arm-a, .la-person-walking.la-on .la-person-walking__arm-a { animation: la-person-walking-arm-a 1.1s linear both; }
.la-person-walking:hover .la-person-walking__hand-a, .la-person-walking.la-on .la-person-walking__hand-a { animation: la-person-walking-hand-a 1.1s linear both; }
.la-person-walking:hover .la-person-walking__arm-b, .la-person-walking.la-on .la-person-walking__arm-b { animation: la-person-walking-arm-b 1.1s linear both; }
.la-person-walking:hover .la-person-walking__hand-b, .la-person-walking.la-on .la-person-walking__hand-b { animation: la-person-walking-hand-b 1.1s linear both; }
.la-person-walking:hover .la-person-walking__fx-thigh, .la-person-walking.la-on .la-person-walking__fx-thigh { animation: la-person-walking-thigh 1.1s linear both; }
@keyframes la-person-walking-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-walking-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-walking-body {
  0% { transform: none; }
  8.333% { transform: translate(0px, -.27px); }
  25% { transform: translate(0px, -1.53px); }
  29.167% { transform: translate(0px, -1.69px); }
  33.333% { transform: translate(0px, -1.72px); }
  37.5% { transform: translate(0px, -1.52px); }
  39.583% { transform: translate(0px, -1.29px); }
  47.917% { transform: translate(0px, .23px); }
  50% { transform: translate(0px, .33px); }
  54.167% { transform: translate(0px, .03px); }
  64.583% { transform: translate(0px, -1.4px); }
  68.75% { transform: translate(0px, -1.69px); }
  75% { transform: translate(0px, -1.81px); }
  81.25% { transform: translate(0px, -1.54px); }
  93.75% { transform: translate(0px, -.39px); }
  100% { transform: none; }
}
@keyframes la-person-walking-leg-a {
  0% { transform: none; }
  6.25% { transform: rotate(1.8deg); }
  10.417% { transform: rotate(4.4deg); }
  14.583% { transform: rotate(8.2deg); }
  20.833% { transform: rotate(15.9deg); }
  31.25% { transform: rotate(32.7deg); }
  33.333% { transform: rotate(37.1deg); }
  41.667% { transform: rotate(60.1deg); }
  45.833% { transform: rotate(70deg); }
  47.917% { transform: rotate(73deg); }
  50% { transform: rotate(74.1deg); }
  52.083% { transform: rotate(72.7deg); }
  54.167% { transform: rotate(68.9deg); }
  56.25% { transform: rotate(63.6deg); }
  64.583% { transform: rotate(38.8deg); }
  72.917% { transform: rotate(11.2deg); }
  75% { transform: rotate(5.8deg); }
  77.083% { transform: rotate(1.9deg); }
  79.167% { transform: rotate(-.4deg); }
  81.25% { transform: rotate(-1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-shin-a {
  0% { transform: none; }
  12.5% { transform: rotate(.2deg); }
  31.25% { transform: rotate(3.2deg); }
  43.75% { transform: rotate(-.2deg); }
  47.917% { transform: rotate(1.8deg); }
  50% { transform: rotate(4.6deg); }
  52.083% { transform: rotate(9.7deg); }
  54.167% { transform: rotate(17.2deg); }
  60.417% { transform: rotate(44.1deg); }
  62.5% { transform: rotate(51.6deg); }
  64.583% { transform: rotate(57deg); }
  66.667% { transform: rotate(59.2deg); }
  68.75% { transform: rotate(58.7deg); }
  72.917% { transform: rotate(52.4deg); }
  87.5% { transform: rotate(16.5deg); }
  91.667% { transform: rotate(8.1deg); }
  95.833% { transform: rotate(2.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-leg-b {
  0% { transform: none; }
  6.25% { transform: rotate(-2.9deg); }
  10.417% { transform: rotate(-7.8deg); }
  14.583% { transform: rotate(-14.6deg); }
  25% { transform: rotate(-36.4deg); }
  27.083% { transform: rotate(-42.1deg); }
  35.417% { transform: rotate(-69.2deg); }
  37.5% { transform: rotate(-73.6deg); }
  39.583% { transform: rotate(-75.1deg); }
  50% { transform: rotate(-74.1deg); }
  54.167% { transform: rotate(-71.1deg); }
  58.333% { transform: rotate(-64.7deg); }
  70.833% { transform: rotate(-41.2deg); }
  81.25% { transform: rotate(-19.5deg); }
  85.417% { transform: rotate(-12deg); }
  89.583% { transform: rotate(-6.3deg); }
  93.75% { transform: rotate(-2.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-shin-b {
  0% { transform: none; }
  4.167% { transform: rotate(4.9deg); }
  8.333% { transform: rotate(12.3deg); }
  12.5% { transform: rotate(22deg); }
  22.917% { transform: rotate(49.2deg); }
  25% { transform: rotate(52.9deg); }
  27.083% { transform: rotate(54.6deg); }
  29.167% { transform: rotate(54.2deg); }
  31.25% { transform: rotate(51.8deg); }
  33.333% { transform: rotate(47.7deg); }
  35.417% { transform: rotate(42deg); }
  39.583% { transform: rotate(28deg); }
  45.833% { transform: rotate(3.6deg); }
  47.917% { transform: rotate(-2.2deg); }
  50% { transform: rotate(-4.6deg); }
  56.25% { transform: rotate(-4.5deg); }
  70.833% { transform: rotate(-1.4deg); }
  83.333% { transform: rotate(-4.5deg); }
  89.583% { transform: rotate(-4.7deg); }
  95.833% { transform: rotate(-2.7deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-arm-a {
  0% { transform: none; }
  4.167% { transform: rotate(1.4deg); }
  8.333% { transform: rotate(5.5deg); }
  12.5% { transform: rotate(12.1deg); }
  16.667% { transform: rotate(21.4deg); }
  20.833% { transform: rotate(32.9deg); }
  33.333% { transform: rotate(71.9deg); }
  43.75% { transform: rotate(111.8deg); }
  45.833% { transform: rotate(117.7deg); }
  47.917% { transform: rotate(121.7deg); }
  50% { transform: rotate(123.2deg); }
  52.083% { transform: rotate(121.7deg); }
  54.167% { transform: rotate(117.7deg); }
  56.25% { transform: rotate(111.8deg); }
  66.667% { transform: rotate(71.9deg); }
  79.167% { transform: rotate(32.9deg); }
  83.333% { transform: rotate(21.4deg); }
  87.5% { transform: rotate(12.1deg); }
  91.667% { transform: rotate(5.5deg); }
  95.833% { transform: rotate(1.4deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-hand-a {
  0% { transform: none; }
  20.833% { transform: rotate(3deg); }
  25% { transform: rotate(2.6deg); }
  29.167% { transform: rotate(.3deg); }
  31.25% { transform: rotate(-2deg); }
  35.417% { transform: rotate(-9.1deg); }
  41.667% { transform: rotate(-23.3deg); }
  45.833% { transform: rotate(-31.5deg); }
  47.917% { transform: rotate(-34deg); }
  50% { transform: rotate(-34.9deg); }
  52.083% { transform: rotate(-34deg); }
  54.167% { transform: rotate(-31.5deg); }
  58.333% { transform: rotate(-23.3deg); }
  64.583% { transform: rotate(-9.1deg); }
  68.75% { transform: rotate(-2deg); }
  70.833% { transform: rotate(.3deg); }
  75% { transform: rotate(2.6deg); }
  79.167% { transform: rotate(3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-arm-b {
  0% { transform: none; }
  4.167% { transform: rotate(-1.4deg); }
  8.333% { transform: rotate(-5.3deg); }
  12.5% { transform: rotate(-11.8deg); }
  16.667% { transform: rotate(-20.8deg); }
  20.833% { transform: rotate(-32.1deg); }
  33.333% { transform: rotate(-70.7deg); }
  43.75% { transform: rotate(-111.5deg); }
  45.833% { transform: rotate(-117.6deg); }
  47.917% { transform: rotate(-121.7deg); }
  50% { transform: rotate(-123.2deg); }
  52.083% { transform: rotate(-121.7deg); }
  54.167% { transform: rotate(-117.6deg); }
  56.25% { transform: rotate(-111.5deg); }
  66.667% { transform: rotate(-70.7deg); }
  79.167% { transform: rotate(-32.1deg); }
  83.333% { transform: rotate(-20.8deg); }
  87.5% { transform: rotate(-11.8deg); }
  91.667% { transform: rotate(-5.3deg); }
  95.833% { transform: rotate(-1.4deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-hand-b {
  0% { transform: none; }
  4.167% { transform: rotate(.9deg); }
  10.417% { transform: rotate(5.2deg); }
  16.667% { transform: rotate(12.9deg); }
  29.167% { transform: rotate(32.8deg); }
  33.333% { transform: rotate(36.7deg); }
  37.5% { transform: rotate(37.9deg); }
  50% { transform: rotate(34.9deg); }
  60.417% { transform: rotate(37.8deg); }
  66.667% { transform: rotate(36.7deg); }
  70.833% { transform: rotate(32.8deg); }
  83.333% { transform: rotate(12.9deg); }
  87.5% { transform: rotate(7.4deg); }
  93.75% { transform: rotate(1.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-thigh {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  .5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; }
  7%, 92% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  99.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking .la-person-walking__fx-limb, .la-person-walking .la-person-walking__joined, .la-person-walking .la-person-walking__body, .la-person-walking .la-person-walking__leg-a, .la-person-walking .la-person-walking__shin-a, .la-person-walking .la-person-walking__leg-b, .la-person-walking .la-person-walking__shin-b, .la-person-walking .la-person-walking__arm-a, .la-person-walking .la-person-walking__hand-a, .la-person-walking .la-person-walking__arm-b, .la-person-walking .la-person-walking__hand-b, .la-person-walking .la-person-walking__fx-thigh { animation: none !important; } }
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
        <path className="la-person-walking__joined" d="m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8" />
        <path className="la-person-walking__joined" d="m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" />
        <g className="la-person-walking__leg-a">
          <path className="la-person-walking__fx-limb" d="M14.938 16.407A2 2 0 0 0 14.532 16.031L12.257 14.447A2 2 0 0 1 11.494 13.414" />
          <g className="la-person-walking__shin-a"><path className="la-person-walking__fx-limb" d="M17 21L15.226 16.881A2 2 0 0 0 14.938 16.407" /></g>
        </g>
        <g className="la-person-walking__leg-b">
          <path className="la-person-walking__fx-limb" d="M8.909 18.93A2 2 0 0 0 9.217 18.349L9.659 17.024" />
          <path className="la-person-walking__fx-thigh" pathLength={1} d="M9.659 17.024L11.494 13.414" />
          <g className="la-person-walking__shin-b"><path className="la-person-walking__fx-limb" d="M6 21L8.429 19.38A2 2 0 0 0 8.909 18.93" /></g>
        </g>
        <g>
          <circle cx="14" cy="4" r="1" fill="currentColor" />
          <path className="la-person-walking__joined" d="m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12" />
          <path className="la-person-walking__fx-limb" d="M11.494 13.414A2 2 0 0 1 11.517 12.13L13 8" />
          <g className="la-person-walking__arm-b">
            <path className="la-person-walking__fx-limb" d="M8.595 9.103A2 2 0 0 1 9.206 8.718L10.642 8.143A2 2 0 0 1 11.385 8L13 8" />
            <g className="la-person-walking__hand-b"><path className="la-person-walking__fx-limb" d="M7 12L8.16 9.68A2 2 0 0 1 8.595 9.103" /></g>
          </g>
          <g className="la-person-walking__arm-a">
            <path className="la-person-walking__fx-limb" d="M13 8L13.559 8A2 2 0 0 1 15.456 9.367L15.738 10.214A2 2 0 0 0 16.125 10.892" />
            <g className="la-person-walking__hand-a">
              <path className="la-person-walking__fx-limb" d="M16.125 10.892A2 2 0 0 0 16.741 11.37L18 12" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonWalkingIcon
