import type { SVGProps } from 'react'

export interface PersonWalkingCaneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Walks with a cane: the stooped figure leans on the planted cane and steps past it, then lifts it, swings it
// forward and sets it down again ahead of the next step.
// Lucide joins the torso with one leg and both arms with each other, so while they move they are swapped for exact
// stand-ins split at the shoulder, elbows, hip and knees (the back leg, drawn as a stub, grows up to the hip); the
// originals come back on the last frame. Poses are computed so the standing foot always stays on the ground.
const css = `
.la-person-walking-cane .la-person-walking-cane__fx-limb { opacity: 0; }
.la-person-walking-cane .la-person-walking-cane__torso { transform-box: view-box; transform-origin: 7.634px 13.44px; }
.la-person-walking-cane .la-person-walking-cane__leg-a { transform-box: view-box; transform-origin: 7.634px 13.44px; }
.la-person-walking-cane .la-person-walking-cane__shin-a { transform-box: view-box; transform-origin: 9.927px 15.411px; }
.la-person-walking-cane .la-person-walking-cane__leg-b { transform-box: view-box; transform-origin: 7.634px 13.44px; }
.la-person-walking-cane .la-person-walking-cane__shin-b { transform-box: view-box; transform-origin: 5.478px 18.853px; }
.la-person-walking-cane .la-person-walking-cane__stick { transform-box: view-box; transform-origin: 15px 12px; }
.la-person-walking-cane .la-person-walking-cane__arm-a { transform-box: view-box; transform-origin: 8px 8px; }
.la-person-walking-cane .la-person-walking-cane__hand-a { transform-box: view-box; transform-origin: 12.638px 11.749px; }
.la-person-walking-cane .la-person-walking-cane__arm-b { transform-box: view-box; transform-origin: 8px 8px; }
.la-person-walking-cane .la-person-walking-cane__hand-b { transform-box: view-box; transform-origin: 4.595px 9.103px; }
.la-person-walking-cane .la-person-walking-cane__fx-thigh { opacity: 0; }
.la-person-walking-cane:hover .la-person-walking-cane__fx-limb, .la-person-walking-cane.la-on .la-person-walking-cane__fx-limb { animation: la-person-walking-cane-show 1.2s both; }
.la-person-walking-cane:hover .la-person-walking-cane__joined, .la-person-walking-cane.la-on .la-person-walking-cane__joined { animation: la-person-walking-cane-hide 1.2s both; }
.la-person-walking-cane:hover .la-person-walking-cane__body, .la-person-walking-cane.la-on .la-person-walking-cane__body { animation: la-person-walking-cane-body 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__torso, .la-person-walking-cane.la-on .la-person-walking-cane__torso { animation: la-person-walking-cane-torso 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__leg-a, .la-person-walking-cane.la-on .la-person-walking-cane__leg-a { animation: la-person-walking-cane-leg-a 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__shin-a, .la-person-walking-cane.la-on .la-person-walking-cane__shin-a { animation: la-person-walking-cane-shin-a 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__leg-b, .la-person-walking-cane.la-on .la-person-walking-cane__leg-b { animation: la-person-walking-cane-leg-b 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__shin-b, .la-person-walking-cane.la-on .la-person-walking-cane__shin-b { animation: la-person-walking-cane-shin-b 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__stick, .la-person-walking-cane.la-on .la-person-walking-cane__stick { animation: la-person-walking-cane-stick 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__arm-a, .la-person-walking-cane.la-on .la-person-walking-cane__arm-a { animation: la-person-walking-cane-arm-a 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__hand-a, .la-person-walking-cane.la-on .la-person-walking-cane__hand-a { animation: la-person-walking-cane-hand-a 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__arm-b, .la-person-walking-cane.la-on .la-person-walking-cane__arm-b { animation: la-person-walking-cane-arm-b 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__hand-b, .la-person-walking-cane.la-on .la-person-walking-cane__hand-b { animation: la-person-walking-cane-hand-b 1.2s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__fx-thigh, .la-person-walking-cane.la-on .la-person-walking-cane__fx-thigh { animation: la-person-walking-cane-thigh 1.2s linear both; }
@keyframes la-person-walking-cane-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-walking-cane-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-walking-cane-body {
  0% { transform: none; }
  8.333% { transform: translate(0px, -.19px); }
  25% { transform: translate(0px, -1.14px); }
  31.25% { transform: translate(0px, -1.25px); }
  35.417% { transform: translate(0px, -1.1px); }
  37.5% { transform: translate(0px, -.91px); }
  45.833% { transform: translate(0px, .4px); }
  50% { transform: translate(0px, .69px); }
  54.167% { transform: translate(0px, .43px); }
  64.583% { transform: translate(0px, -.97px); }
  68.75% { transform: translate(0px, -1.25px); }
  72.917% { transform: translate(0px, -1.36px); }
  79.167% { transform: translate(0px, -1.21px); }
  91.667% { transform: translate(0px, -.29px); }
  95.833% { transform: translate(0px, -.09px); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-torso {
  0% { transform: none; }
  20.833% { transform: rotate(5deg); }
  77.083% { transform: rotate(4.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-leg-a {
  0% { transform: none; }
  8.333% { transform: rotate(2.8deg); }
  12.5% { transform: rotate(6.3deg); }
  18.75% { transform: rotate(14.1deg); }
  33.333% { transform: rotate(39deg); }
  43.75% { transform: rotate(63.8deg); }
  47.917% { transform: rotate(70.1deg); }
  50% { transform: rotate(71deg); }
  52.083% { transform: rotate(69.8deg); }
  54.167% { transform: rotate(66.5deg); }
  64.583% { transform: rotate(39.1deg); }
  72.917% { transform: rotate(22deg); }
  77.083% { transform: rotate(15deg); }
  81.25% { transform: rotate(9.9deg); }
  89.583% { transform: rotate(3.5deg); }
  95.833% { transform: rotate(.6deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-shin-a {
  0% { transform: none; }
  10.417% { transform: rotate(-.9deg); }
  31.25% { transform: rotate(-5deg); }
  50% { transform: rotate(-1.6deg); }
  52.083% { transform: rotate(-.1deg); }
  54.167% { transform: rotate(3.4deg); }
  64.583% { transform: rotate(31.3deg); }
  66.667% { transform: rotate(34.9deg); }
  68.75% { transform: rotate(35.3deg); }
  70.833% { transform: rotate(33.5deg); }
  72.917% { transform: rotate(30.3deg); }
  79.167% { transform: rotate(18.7deg); }
  87.5% { transform: rotate(8.6deg); }
  93.75% { transform: rotate(2.5deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-leg-b {
  0% { transform: none; }
  6.25% { transform: rotate(-2.6deg); }
  12.5% { transform: rotate(-9.8deg); }
  27.083% { transform: rotate(-36.4deg); }
  37.5% { transform: rotate(-57.5deg); }
  45.833% { transform: rotate(-68.7deg); }
  50% { transform: rotate(-71deg); }
  52.083% { transform: rotate(-70.3deg); }
  56.25% { transform: rotate(-65deg); }
  66.667% { transform: rotate(-43.2deg); }
  81.25% { transform: rotate(-16.6deg); }
  85.417% { transform: rotate(-10.2deg); }
  89.583% { transform: rotate(-5.3deg); }
  93.75% { transform: rotate(-1.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-shin-b {
  0% { transform: none; }
  4.167% { transform: rotate(1.4deg); }
  10.417% { transform: rotate(7.4deg); }
  16.667% { transform: rotate(17.4deg); }
  25% { transform: rotate(33.6deg); }
  27.083% { transform: rotate(36.5deg); }
  29.167% { transform: rotate(36.9deg); }
  31.25% { transform: rotate(35.2deg); }
  33.333% { transform: rotate(31.7deg); }
  39.583% { transform: rotate(17.7deg); }
  45.833% { transform: rotate(5.9deg); }
  47.917% { transform: rotate(2.8deg); }
  50% { transform: rotate(1.6deg); }
  70.833% { transform: rotate(-3.4deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-stick {
  0% { transform: none; }
  10.417% { transform: rotate(11.7deg); }
  16.667% { transform: rotate(14.6deg); }
  25% { transform: rotate(14.5deg); }
  29.167% { transform: rotate(17.6deg); }
  33.333% { transform: rotate(24deg); }
  35.417% { transform: rotate(29deg); }
  37.5% { transform: rotate(35.6deg); }
  39.583% { transform: rotate(43.7deg); }
  43.75% { transform: rotate(62.1deg); }
  45.833% { transform: rotate(69.7deg); }
  47.917% { transform: rotate(75.3deg); }
  50% { transform: rotate(78.8deg); }
  52.083% { transform: rotate(97.5deg); }
  54.167% { transform: rotate(104.1deg); }
  56.25% { transform: rotate(104.1deg); }
  58.333% { transform: rotate(100.7deg); }
  60.417% { transform: rotate(95.2deg); }
  62.5% { transform: rotate(88.3deg); }
  66.667% { transform: rotate(72.6deg); }
  68.75% { transform: rotate(62.2deg); }
  70.833% { transform: rotate(49.8deg); }
  75% { transform: rotate(20.8deg); }
  77.083% { transform: rotate(4.8deg); }
  79.167% { transform: rotate(-15.3deg); }
  81.25% { transform: rotate(-28.8deg); }
  85.417% { transform: rotate(-30.4deg); }
  91.667% { transform: rotate(-27deg); }
  93.75% { transform: rotate(-20.9deg); }
  95.833% { transform: rotate(-7.6deg); }
  97.917% { transform: rotate(-1.9deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-arm-a {
  0% { transform: none; }
  33.333% { transform: rotate(7deg); }
  39.583% { transform: rotate(6.2deg); }
  47.917% { transform: rotate(-2deg); }
  50% { transform: rotate(-3.1deg); }
  52.083% { transform: rotate(-15.4deg); }
  54.167% { transform: rotate(-23.4deg); }
  56.25% { transform: rotate(-27.1deg); }
  58.333% { transform: rotate(-27.6deg); }
  60.417% { transform: rotate(-26.1deg); }
  66.667% { transform: rotate(-18.2deg); }
  72.917% { transform: rotate(-7.1deg); }
  75% { transform: rotate(-5.1deg); }
  77.083% { transform: rotate(-5deg); }
  81.25% { transform: rotate(-10.4deg); }
  85.417% { transform: rotate(-8.2deg); }
  91.667% { transform: rotate(-8.6deg); }
  93.75% { transform: rotate(-6.9deg); }
  95.833% { transform: rotate(-2.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-hand-a {
  0% { transform: none; }
  10.417% { transform: rotate(-13.2deg); }
  14.583% { transform: rotate(-16.9deg); }
  18.75% { transform: rotate(-18deg); }
  25% { transform: rotate(-17.6deg); }
  27.083% { transform: rotate(-18.7deg); }
  31.25% { transform: rotate(-23.1deg); }
  35.417% { transform: rotate(-31deg); }
  43.75% { transform: rotate(-55.9deg); }
  45.833% { transform: rotate(-60.2deg); }
  47.917% { transform: rotate(-63deg); }
  50% { transform: rotate(-64.3deg); }
  52.083% { transform: rotate(-70.9deg); }
  54.167% { transform: rotate(-70.1deg); }
  64.583% { transform: rotate(-56.8deg); }
  68.75% { transform: rotate(-48.2deg); }
  70.833% { transform: rotate(-41.4deg); }
  72.917% { transform: rotate(-32.1deg); }
  75% { transform: rotate(-20.4deg); }
  77.083% { transform: rotate(-5.4deg); }
  79.167% { transform: rotate(17.3deg); }
  81.25% { transform: rotate(32.8deg); }
  91.667% { transform: rotate(32.8deg); }
  93.75% { transform: rotate(26deg); }
  95.833% { transform: rotate(9deg); }
  97.917% { transform: rotate(2.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-arm-b {
  0% { transform: none; }
  4.167% { transform: rotate(-1.3deg); }
  8.333% { transform: rotate(-5.2deg); }
  12.5% { transform: rotate(-11.6deg); }
  16.667% { transform: rotate(-20.4deg); }
  20.833% { transform: rotate(-31.5deg); }
  33.333% { transform: rotate(-69.8deg); }
  43.75% { transform: rotate(-111.2deg); }
  45.833% { transform: rotate(-117.4deg); }
  47.917% { transform: rotate(-121.6deg); }
  50% { transform: rotate(-123.1deg); }
  52.083% { transform: rotate(-121.6deg); }
  54.167% { transform: rotate(-117.4deg); }
  56.25% { transform: rotate(-111.2deg); }
  66.667% { transform: rotate(-69.8deg); }
  79.167% { transform: rotate(-31.5deg); }
  83.333% { transform: rotate(-20.4deg); }
  87.5% { transform: rotate(-11.6deg); }
  91.667% { transform: rotate(-5.2deg); }
  95.833% { transform: rotate(-1.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-hand-b {
  0% { transform: none; }
  6.25% { transform: rotate(1.8deg); }
  12.5% { transform: rotate(7deg); }
  16.667% { transform: rotate(12.2deg); }
  27.083% { transform: rotate(27.7deg); }
  31.25% { transform: rotate(31.9deg); }
  33.333% { transform: rotate(32deg); }
  35.417% { transform: rotate(30.8deg); }
  39.583% { transform: rotate(25deg); }
  45.833% { transform: rotate(13.7deg); }
  47.917% { transform: rotate(11.3deg); }
  50% { transform: rotate(10.3deg); }
  52.083% { transform: rotate(11.3deg); }
  54.167% { transform: rotate(13.7deg); }
  62.5% { transform: rotate(28.3deg); }
  66.667% { transform: rotate(32deg); }
  68.75% { transform: rotate(31.9deg); }
  70.833% { transform: rotate(30.2deg); }
  83.333% { transform: rotate(12.2deg); }
  89.583% { transform: rotate(5deg); }
  95.833% { transform: rotate(.8deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-thigh {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  .5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; }
  7%, 92% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  99.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-cane .la-person-walking-cane__fx-limb, .la-person-walking-cane .la-person-walking-cane__joined, .la-person-walking-cane .la-person-walking-cane__body, .la-person-walking-cane .la-person-walking-cane__torso, .la-person-walking-cane .la-person-walking-cane__leg-a, .la-person-walking-cane .la-person-walking-cane__shin-a, .la-person-walking-cane .la-person-walking-cane__leg-b, .la-person-walking-cane .la-person-walking-cane__shin-b, .la-person-walking-cane .la-person-walking-cane__stick, .la-person-walking-cane .la-person-walking-cane__arm-a, .la-person-walking-cane .la-person-walking-cane__hand-a, .la-person-walking-cane .la-person-walking-cane__arm-b, .la-person-walking-cane .la-person-walking-cane__hand-b, .la-person-walking-cane .la-person-walking-cane__fx-thigh { animation: none !important; } }
`

export function PersonWalkingCaneIcon({ size = 24, animate, className, ...props }: PersonWalkingCaneIconProps) {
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
      className={`la-person-walking-cane${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-walking-cane__body">
        <path className="la-person-walking-cane__joined" d="m12 21-1.796-5.069a2 2 0 0 0-.693-.937l-1.56-1.16a1 1 0 0 1-.4-.893L8 8" />
        <path className="la-person-walking-cane__joined" d="m3 21 2.035-1.645a2 2 0 0 0 .696-1.122l.384-1.733" />
        <g className="la-person-walking-cane__leg-a">
          <path className="la-person-walking-cane__fx-limb" d="M9.927 15.411A2 2 0 0 0 9.511 14.994L7.951 13.834A1 1 0 0 1 7.634 13.44" />
          <g className="la-person-walking-cane__shin-a"><path className="la-person-walking-cane__fx-limb" d="M12 21L10.204 15.931A2 2 0 0 0 9.927 15.411" /></g>
        </g>
        <g className="la-person-walking-cane__leg-b">
          <path className="la-person-walking-cane__fx-limb" d="M5.478 18.853A2 2 0 0 0 5.731 18.233L6.115 16.5" />
          <path className="la-person-walking-cane__fx-thigh" pathLength={1} d="M6.115 16.5L7.634 13.44" />
          <g className="la-person-walking-cane__shin-b"><path className="la-person-walking-cane__fx-limb" d="M3 21L5.035 19.355A2 2 0 0 0 5.478 18.853" /></g>
        </g>
        <g className="la-person-walking-cane__torso">
          <circle cx="9" cy="4" r="1" fill="currentColor" />
          <path className="la-person-walking-cane__joined" d="m21 21-6-9h-1.392a2 2 0 0 1-1.696-.94l-1.325-2.12A2 2 0 0 0 8.893 8H7.385a2 2 0 0 0-.743.143l-1.436.575a2 2 0 0 0-1.046.962L3 12" />
          <path className="la-person-walking-cane__fx-limb" d="M7.634 13.44A1 1 0 0 1 7.551 12.941L8 8" />
          <g className="la-person-walking-cane__arm-b">
            <path className="la-person-walking-cane__fx-limb" d="M8 8L7.385 8A2 2 0 0 0 6.642 8.143L5.206 8.718A2 2 0 0 0 4.595 9.103" />
            <g className="la-person-walking-cane__hand-b"><path className="la-person-walking-cane__fx-limb" d="M4.595 9.103A2 2 0 0 0 4.16 9.68L3 12" /></g>
          </g>
          <g className="la-person-walking-cane__arm-a">
            <path className="la-person-walking-cane__fx-limb" d="M12.638 11.749A2 2 0 0 1 11.912 11.06L10.587 8.94A2 2 0 0 0 8.893 8L8 8" />
            <g className="la-person-walking-cane__hand-a">
              <path className="la-person-walking-cane__fx-limb" d="M15 12L13.608 12A2 2 0 0 1 12.638 11.749" />
              <g className="la-person-walking-cane__stick"><path className="la-person-walking-cane__fx-limb" d="M15 12l6 9" /></g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonWalkingCaneIcon
