import type { SVGProps } from 'react'

export interface PersonWalkingCaneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Walking with a cane: the cane is planted and the figure steps up past it, then it is lifted, swung forward and planted
// again with the next step.
// Lucide joins the torso with one leg, both arms with each other and the front arm with the cane, so while it walks they are swapped for
// exact stand-ins split at the joints; the feet and the tip of the cane are computed to stay on the ground.
const css = `
.la-person-walking-cane .la-person-walking-cane__fx-limb { opacity: 0; }
.la-person-walking-cane .la-person-walking-cane__thigh-a, .la-person-walking-cane .la-person-walking-cane__thigh-b { transform-box: view-box; transform-origin: 7.634px 13.44px; }
.la-person-walking-cane .la-person-walking-cane__shin-a { transform-box: view-box; transform-origin: 9.927px 15.411px; }
.la-person-walking-cane .la-person-walking-cane__shin-b { transform-box: view-box; transform-origin: 5.478px 18.853px; }
.la-person-walking-cane .la-person-walking-cane__arm-b { transform-box: view-box; transform-origin: 8.2px 8px; }
.la-person-walking-cane .la-person-walking-cane__fore-b { transform-box: view-box; transform-origin: 4.771px 9.295px; }
.la-person-walking-cane .la-person-walking-cane__arm-a { transform-box: view-box; transform-origin: 8.2px 8px; }
.la-person-walking-cane .la-person-walking-cane__fore-a { transform-box: view-box; transform-origin: 12.638px 11.749px; }
.la-person-walking-cane .la-person-walking-cane__stick { transform-box: view-box; transform-origin: 15px 12px; }
.la-person-walking-cane:hover .la-person-walking-cane__joined, .la-person-walking-cane.la-on .la-person-walking-cane__joined { animation: la-person-walking-cane-joined 1.05s both; }
.la-person-walking-cane:hover .la-person-walking-cane__fx-limb, .la-person-walking-cane.la-on .la-person-walking-cane__fx-limb { animation: la-person-walking-cane-fx-limb 1.05s both; }
.la-person-walking-cane:hover .la-person-walking-cane__body, .la-person-walking-cane.la-on .la-person-walking-cane__body { animation: la-person-walking-cane-body 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__thigh-a, .la-person-walking-cane.la-on .la-person-walking-cane__thigh-a { animation: la-person-walking-cane-thigh-a 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__shin-a, .la-person-walking-cane.la-on .la-person-walking-cane__shin-a { animation: la-person-walking-cane-shin-a 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__thigh-b, .la-person-walking-cane.la-on .la-person-walking-cane__thigh-b { animation: la-person-walking-cane-thigh-b 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__shin-b, .la-person-walking-cane.la-on .la-person-walking-cane__shin-b { animation: la-person-walking-cane-shin-b 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__arm-b, .la-person-walking-cane.la-on .la-person-walking-cane__arm-b { animation: la-person-walking-cane-arm-b 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__fore-b, .la-person-walking-cane.la-on .la-person-walking-cane__fore-b { animation: la-person-walking-cane-fore-b 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__arm-a, .la-person-walking-cane.la-on .la-person-walking-cane__arm-a { animation: la-person-walking-cane-arm-a 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__fore-a, .la-person-walking-cane.la-on .la-person-walking-cane__fore-a { animation: la-person-walking-cane-fore-a 1.05s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__stick, .la-person-walking-cane.la-on .la-person-walking-cane__stick { animation: la-person-walking-cane-stick 1.05s linear both; }
@keyframes la-person-walking-cane-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .095% { opacity: 0; animation-timing-function: steps(1, end); }
  98.095%, 100% { opacity: 1; }
}
@keyframes la-person-walking-cane-fx-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .095% { opacity: 1; animation-timing-function: steps(1, end); }
  98.095%, 100% { opacity: 0; }
}
@keyframes la-person-walking-cane-body {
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
@keyframes la-person-walking-cane-thigh-a {
  0% { transform: none; }
  10% { transform: rotate(-3.6deg); }
  15.048% { transform: rotate(1.6deg); }
  20% { transform: rotate(17.9deg); }
  25.048% { transform: rotate(43.5deg); }
  35.048% { transform: rotate(54.1deg); }
  40% { transform: rotate(44.4deg); }
  45.048% { transform: rotate(48.6deg); }
  50% { transform: rotate(67.8deg); }
  55.048% { transform: rotate(46.5deg); }
  75.048% { transform: rotate(-2.6deg); }
  80% { transform: rotate(-9.5deg); }
  85.048% { transform: rotate(-11.2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-shin-a {
  0% { transform: none; }
  10% { transform: rotate(11.4deg); }
  15.048% { transform: rotate(12.7deg); }
  20% { transform: rotate(.3deg); }
  25.048% { transform: rotate(-27.2deg); }
  35.048% { transform: rotate(-22.5deg); }
  40% { transform: rotate(3.5deg); }
  45.048% { transform: rotate(8.9deg); }
  50% { transform: rotate(-9.4deg); }
  55.048% { transform: rotate(22.5deg); }
  60% { transform: rotate(33.5deg); }
  70% { transform: rotate(37.5deg); }
  80% { transform: rotate(29.1deg); }
  95.048% { transform: rotate(3.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-thigh-b {
  0% { transform: none; }
  15.048% { transform: rotate(-12.1deg); }
  35.048% { transform: rotate(-57deg); }
  45.048% { transform: rotate(-67.7deg); }
  55.048% { transform: rotate(-60.9deg); }
  65.048% { transform: rotate(-37.5deg); }
  70% { transform: rotate(-22.9deg); }
  85.048% { transform: rotate(-15.1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-shin-b {
  0% { transform: none; }
  20% { transform: rotate(39deg); }
  30% { transform: rotate(39.6deg); }
  40% { transform: rotate(30deg); }
  50% { transform: rotate(7.1deg); }
  55.048% { transform: rotate(18.5deg); }
  60% { transform: rotate(12.9deg); }
  70% { transform: rotate(-25.6deg); }
  75.048% { transform: rotate(-17.7deg); }
  80% { transform: rotate(4.5deg); }
  85.048% { transform: rotate(14.4deg); }
  90% { transform: rotate(12.1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-arm-b {
  0% { transform: none; }
  15.048% { transform: rotate(-4.2deg); }
  40% { transform: rotate(-53.7deg); }
  50% { transform: rotate(-62deg); }
  60% { transform: rotate(-53.7deg); }
  85.048% { transform: rotate(-4.2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-fore-b {
  0% { transform: none; }
  20% { transform: rotate(4.1deg); }
  45.048% { transform: rotate(21.2deg); }
  60% { transform: rotate(19.1deg); }
  90% { transform: rotate(.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-arm-a {
  0% { transform: none; }
  20% { transform: rotate(9deg); }
  35.048% { transform: rotate(17.7deg); }
  50% { transform: rotate(14deg); }
  60% { transform: rotate(7.9deg); }
  75.048% { transform: rotate(6.3deg); }
  95.048% { transform: rotate(.2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-fore-a {
  0% { transform: none; }
  15.048% { transform: rotate(-12.8deg); }
  25.048% { transform: rotate(-13.6deg); }
  30% { transform: rotate(-22.3deg); }
  45.048% { transform: rotate(-70.2deg); }
  50% { transform: rotate(-79.6deg); }
  55.048% { transform: rotate(-83.4deg); }
  60% { transform: rotate(-78.8deg); }
  90% { transform: rotate(-11.3deg); }
  95.048% { transform: rotate(-3.3deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-stick {
  0% { transform: none; }
  15.048% { transform: rotate(10.2deg); }
  25.048% { transform: rotate(8.3deg); }
  30% { transform: rotate(15.7deg); }
  40% { transform: rotate(51deg); }
  45.048% { transform: rotate(69.6deg); }
  55.048% { transform: rotate(90.5deg); }
  60% { transform: rotate(85.3deg); }
  80% { transform: rotate(32.4deg); }
  95.048% { transform: rotate(3.1deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-cane .la-person-walking-cane__joined, .la-person-walking-cane .la-person-walking-cane__fx-limb, .la-person-walking-cane .la-person-walking-cane__body, .la-person-walking-cane .la-person-walking-cane__thigh-a, .la-person-walking-cane .la-person-walking-cane__shin-a, .la-person-walking-cane .la-person-walking-cane__thigh-b, .la-person-walking-cane .la-person-walking-cane__shin-b, .la-person-walking-cane .la-person-walking-cane__arm-b, .la-person-walking-cane .la-person-walking-cane__fore-b, .la-person-walking-cane .la-person-walking-cane__arm-a, .la-person-walking-cane .la-person-walking-cane__fore-a, .la-person-walking-cane .la-person-walking-cane__stick { animation: none !important; } }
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
        <g className="la-person-walking-cane__joined">
          <path d="m12 21-1.796-5.069a2 2 0 0 0-.693-.937l-1.56-1.16a1 1 0 0 1-.4-.893L8 8" />
          <path d="m21 21-6-9h-1.392a2 2 0 0 1-1.696-.94l-1.325-2.12A2 2 0 0 0 8.893 8H7.385a2 2 0 0 0-.743.143l-1.436.575a2 2 0 0 0-1.046.962L3 12" />
          <path d="m3 21 2.035-1.645a2 2 0 0 0 .696-1.122l.384-1.733" />
        </g>
        <circle cx="9" cy="4" r="1" fill="currentColor" />
        <g className="la-person-walking-cane__fx-limb">
          <path className="la-person-walking-cane__fx-limb-s" d="M7.634 13.44A1 1 0 0 1 7.551 12.941L8 8" />
          <g className="la-person-walking-cane__thigh-a">
            <path className="la-person-walking-cane__fx-limb-s" d="M9.927 15.411A2 2 0 0 0 9.511 14.994L7.951 13.834A1 1 0 0 1 7.634 13.44" />
            <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__shin-a" d="M12 21L10.204 15.931A2 2 0 0 0 9.927 15.411" />
          </g>
          <g className="la-person-walking-cane__thigh-b">
            <path className="la-person-walking-cane__fx-limb-s" d="M5.478 18.853A2 2 0 0 0 5.731 18.233L6.115 16.5" />
            <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__shin-b" d="M3 21L5.035 19.355A2 2 0 0 0 5.478 18.853" />
          </g>
          <g className="la-person-walking-cane__arm-b">
            <path className="la-person-walking-cane__fx-limb-s" d="M8.2 8L7.385 8A2 2 0 0 0 6.642 8.143L5.206 8.718A2 2 0 0 0 4.771 9.295" />
            <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__fore-b" d="M3 12L4.16 9.68A2 2 0 0 1 4.771 9.295" />
          </g>
          <g className="la-person-walking-cane__arm-a">
            <path className="la-person-walking-cane__fx-limb-s" d="M8.2 8L8.893 8A2 2 0 0 1 10.587 8.94L11.912 11.06A2 2 0 0 0 12.638 11.749" />
            <g className="la-person-walking-cane__fore-a">
              <path className="la-person-walking-cane__fx-limb-s" d="M15 12L13.608 12A2 2 0 0 1 12.638 11.749" />
              <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__stick" d="m15 12 6 9" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonWalkingCaneIcon
